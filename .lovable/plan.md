

# Fix Admin Dashboard Loading Issue - Root Cause Analysis

## Problem Identified

The continuous loading issue is caused by a **race condition** between the initial session check and the async session restoration from localStorage.

### How the bug manifests:

1. User navigates to `/admin` page
2. `useAdminCheck` hook runs with `loading = true`
3. `checkAdminStatus()` is called immediately
4. `supabase.auth.getSession()` returns `null` because the session hasn't been restored from localStorage yet
5. Since `session?.user` is `null`, the code sets `loading = false` and returns early
6. AdminDashboard sees `loading = false` and `user = null`, so it redirects to `/auth`
7. Meanwhile, `onAuthStateChange` fires with the actual session, but the redirect has already happened

### Why the previous fix didn't work:

The previous fix added `setLoading(false)` to `onAuthStateChange`, but the real issue is that `checkAdminStatus()` sets `loading = false` too early when `getSession()` returns `null` before the session is restored.

## Solution

Restructure the `useAdminCheck` hook to properly handle the async nature of session restoration:

### Option 1: Wait for `onAuthStateChange` only (Recommended)

Instead of calling `getSession()` on mount, rely solely on the `onAuthStateChange` callback which fires with the `INITIAL_SESSION` event when the session is properly restored.

```text
Changes to src/hooks/useAdminCheck.ts:
1. Remove the separate checkAdminStatus() function
2. Handle all session logic in onAuthStateChange callback
3. The INITIAL_SESSION event guarantees the session is properly loaded
```

### Option 2: Use getSession() with retry logic

Wait for the session to be available by checking if the auth state has been initialized.

## Implementation Details

### Updated useAdminCheck.ts

The hook will be restructured to:

1. Start with `loading = true`
2. Set up `onAuthStateChange` listener
3. When the listener fires (including `INITIAL_SESSION` event):
   - Set the user state
   - If user exists, query `user_roles` for admin role
   - Set `isAdmin` based on the query result
   - Set `loading = false` after the check completes
4. Handle errors gracefully to prevent stuck loading states

### Key Changes

```text
- Remove checkAdminStatus() function that runs on mount
- Move all logic to onAuthStateChange callback
- The INITIAL_SESSION event fires on page load with the restored session
- This ensures we never check roles before the session is available
```

## Files to Modify

1. **src/hooks/useAdminCheck.ts** - Restructure to use only `onAuthStateChange` for session handling

## Expected Behavior After Fix

1. User navigates to `/admin`
2. Page shows loading spinner
3. `onAuthStateChange` fires with `INITIAL_SESSION` event and the restored session
4. Hook queries `user_roles` table to check admin status
5. Loading spinner disappears
6. Dashboard displays correctly for admin users

## Technical Notes

- The Supabase `onAuthStateChange` listener fires with `INITIAL_SESSION` as the first event when the session is restored from localStorage
- This is more reliable than `getSession()` which may return `null` if called before the session is restored
- The auth state listener is guaranteed to fire at least once on component mount

