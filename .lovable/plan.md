
# Fix Admin Dashboard Loading Issue

## Problem Analysis
The admin page keeps loading indefinitely due to two issues:
1. **Missing loading state update**: The `useAdminCheck` hook never sets `loading` to `false` in the `onAuthStateChange` callback, causing an infinite loading spinner
2. **Race condition**: Auth state changes can fire before the initial check completes, causing state management issues

## Solution

### Step 1: Fix the useAdminCheck Hook
Update `src/hooks/useAdminCheck.ts` to properly handle loading state in all scenarios:

```text
Changes:
- Add setLoading(false) after the role check in onAuthStateChange
- Set loading to true before starting role check in onAuthStateChange
- Add proper error handling to prevent stuck loading states
```

### Step 2: Fix First-User Admin Assignment Trigger
Update the `handle_new_user` database function to use `ON CONFLICT DO NOTHING` to prevent duplicate key errors when the admin role already exists.

---

## Technical Details

### useAdminCheck Hook Fix
The hook currently only sets loading to false in the initial `checkAdminStatus()` function. The `onAuthStateChange` callback can fire on token refresh or other auth events, but it never updates the loading state. This means:

1. Page loads, `loading = true`
2. Initial `checkAdminStatus()` runs and sets `loading = false`  
3. An auth event fires (token refresh, etc.)
4. `onAuthStateChange` runs but doesn't set loading state
5. If timing is wrong, loading can remain `true` forever

The fix adds `setLoading(false)` at the end of the `onAuthStateChange` handler.

### Database Trigger Fix
The `handle_new_user` function needs `ON CONFLICT (user_id, role) DO NOTHING` on the INSERT to user_roles to handle cases where the role already exists (e.g., from manual assignment or re-runs).

---

## Files Changed
1. `src/hooks/useAdminCheck.ts` - Add loading state management to auth state change handler
2. Database migration - Update `handle_new_user` function with conflict handling

## Expected Result
- Admin dashboard loads correctly for authenticated admin users
- First signup automatically gets admin role without duplicate key errors
- Subsequent signups get the "user" role by default
