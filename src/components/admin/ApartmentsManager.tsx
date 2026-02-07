import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Eye, Search, MoreHorizontal, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import ImageUploader from "./ImageUploader";

interface Apartment {
  id: string;
  title: string;
  slug: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  size_sqft: number | null;
  price_monthly: number;
  available: boolean;
  featured: boolean;
  description: string | null;
  amenities: string[] | null;
  images: string[] | null;
}

const ApartmentsManager = () => {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingApartment, setEditingApartment] = useState<Apartment | null>(null);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    location: "",
    bedrooms: 1,
    bathrooms: 1,
    size_sqft: "",
    price_monthly: "",
    available: true,
    featured: false,
    description: "",
    amenities: "",
    images: [] as string[],
  });

  useEffect(() => {
    fetchApartments();

    // Set up realtime subscription
    const channel = supabase
      .channel("apartments-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "apartments",
        },
        (payload) => {
          console.log("Realtime update:", payload);
          if (payload.eventType === "INSERT") {
            setApartments((prev) => [payload.new as Apartment, ...prev]);
          } else if (payload.eventType === "UPDATE") {
            setApartments((prev) =>
              prev.map((apt) =>
                apt.id === payload.new.id ? (payload.new as Apartment) : apt
              )
            );
          } else if (payload.eventType === "DELETE") {
            setApartments((prev) =>
              prev.filter((apt) => apt.id !== payload.old.id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchApartments = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("apartments")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Fetch error:", error);
      toast({ title: "Error", description: "Failed to fetch apartments", variant: "destructive" });
    } else {
      setApartments(data || []);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    // Validation
    if (!formData.title.trim()) {
      toast({ title: "Error", description: "Title is required", variant: "destructive" });
      setSaving(false);
      return;
    }

    if (!formData.location.trim()) {
      toast({ title: "Error", description: "Location is required", variant: "destructive" });
      setSaving(false);
      return;
    }

    if (!formData.price_monthly || parseInt(formData.price_monthly) <= 0) {
      toast({ title: "Error", description: "Valid price is required", variant: "destructive" });
      setSaving(false);
      return;
    }

    const apartmentData = {
      title: formData.title.trim(),
      slug: formData.slug.trim() || formData.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      location: formData.location.trim(),
      bedrooms: formData.bedrooms,
      bathrooms: formData.bathrooms,
      size_sqft: formData.size_sqft ? parseInt(formData.size_sqft) : null,
      price_monthly: parseInt(formData.price_monthly),
      available: formData.available,
      featured: formData.featured,
      description: formData.description.trim() || null,
      amenities: formData.amenities.split(",").map((a) => a.trim()).filter(Boolean),
      images: formData.images,
    };

    console.log("Submitting apartment data:", apartmentData);

    try {
      if (editingApartment) {
        const { error } = await supabase
          .from("apartments")
          .update(apartmentData)
          .eq("id", editingApartment.id);

        if (error) {
          console.error("Update error:", error);
          toast({ 
            title: "Error", 
            description: `Failed to update apartment: ${error.message}`, 
            variant: "destructive" 
          });
        } else {
          toast({ title: "Success", description: "Apartment updated successfully" });
          setIsDialogOpen(false);
          resetForm();
        }
      } else {
        const { error } = await supabase.from("apartments").insert([apartmentData]);

        if (error) {
          console.error("Insert error:", error);
          toast({ 
            title: "Error", 
            description: `Failed to create apartment: ${error.message}`, 
            variant: "destructive" 
          });
        } else {
          toast({ title: "Success", description: "Apartment created successfully" });
          setIsDialogOpen(false);
          resetForm();
        }
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      toast({ 
        title: "Error", 
        description: "An unexpected error occurred", 
        variant: "destructive" 
      });
    }

    setSaving(false);
  };

  const handleEdit = (apartment: Apartment) => {
    setEditingApartment(apartment);
    setFormData({
      title: apartment.title,
      slug: apartment.slug,
      location: apartment.location,
      bedrooms: apartment.bedrooms,
      bathrooms: apartment.bathrooms,
      size_sqft: apartment.size_sqft?.toString() || "",
      price_monthly: apartment.price_monthly.toString(),
      available: apartment.available,
      featured: apartment.featured,
      description: apartment.description || "",
      amenities: apartment.amenities?.join(", ") || "",
      images: apartment.images || [],
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("apartments").delete().eq("id", id);

    if (error) {
      console.error("Delete error:", error);
      toast({ title: "Error", description: `Failed to delete apartment: ${error.message}`, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Apartment deleted successfully" });
    }
  };

  const toggleAvailability = async (id: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from("apartments")
      .update({ available: !currentStatus })
      .eq("id", id);

    if (error) {
      console.error("Toggle error:", error);
      toast({ title: "Error", description: `Failed to update status: ${error.message}`, variant: "destructive" });
    }
  };

  const resetForm = () => {
    setEditingApartment(null);
    setFormData({
      title: "",
      slug: "",
      location: "",
      bedrooms: 1,
      bathrooms: 1,
      size_sqft: "",
      price_monthly: "",
      available: true,
      featured: false,
      description: "",
      amenities: "",
      images: [],
    });
  };

  const filteredApartments = apartments.filter(
    (apt) =>
      apt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-serif text-2xl lg:text-3xl font-medium text-foreground">
            Rooms & Suites
          </h2>
          <p className="text-muted-foreground">Manage your hotel room listings</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={fetchApartments} disabled={loading}>
            <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm(); }}>
            <Button className="gap-2" onClick={() => setIsDialogOpen(true)}>
              <Plus size={18} />
              Add Room
            </Button>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingApartment ? "Edit Room" : "Add New Room"}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Modern Downtown Loft"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="slug">Slug</Label>
                    <Input
                      id="slug"
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      placeholder="auto-generated if empty"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Resort Area *</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Oceanfront Villa, Beach House"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Nightly Rate ($) *</Label>
                    <Input
                      id="price"
                      type="number"
                      min="1"
                      value={formData.price_monthly}
                      onChange={(e) => setFormData({ ...formData, price_monthly: e.target.value })}
                      placeholder="2500"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bedrooms">Max Guests</Label>
                    <Input
                      id="bedrooms"
                      type="number"
                      min="1"
                      value={formData.bedrooms}
                      onChange={(e) => setFormData({ ...formData, bedrooms: parseInt(e.target.value) || 1 })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bathrooms">Bathrooms</Label>
                    <Input
                      id="bathrooms"
                      type="number"
                      min="0"
                      value={formData.bathrooms}
                      onChange={(e) => setFormData({ ...formData, bathrooms: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="size">Size (sq ft)</Label>
                    <Input
                      id="size"
                      type="number"
                      value={formData.size_sqft}
                      onChange={(e) => setFormData({ ...formData, size_sqft: e.target.value })}
                      placeholder="850"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amenities">Amenities (comma-separated)</Label>
                    <Input
                      id="amenities"
                      value={formData.amenities}
                      onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                      placeholder="WiFi, Gym, Pool"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    placeholder="A beautiful apartment with stunning views..."
                  />
                </div>

                {/* Image Upload Section */}
                <div className="space-y-2">
                  <Label>Property Images</Label>
                  <ImageUploader
                    images={formData.images}
                    onImagesChange={(images) => setFormData({ ...formData, images })}
                  />
                </div>

                <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                    <Switch
                      id="available"
                      checked={formData.available}
                      onCheckedChange={(checked) => setFormData({ ...formData, available: checked })}
                    />
                    <Label htmlFor="available">Available</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      id="featured"
                      checked={formData.featured}
                      onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                    />
                    <Label htmlFor="featured">Featured</Label>
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button type="submit" disabled={saving}>
                    {saving ? "Saving..." : editingApartment ? "Update" : "Create"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search apartments..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 text-center text-muted-foreground">Loading...</div>
          ) : filteredApartments.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">No apartments found</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead className="hidden sm:table-cell">Location</TableHead>
                    <TableHead className="hidden md:table-cell">Price</TableHead>
                    <TableHead className="hidden lg:table-cell">Beds</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-16"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredApartments.map((apartment) => (
                    <TableRow key={apartment.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          {apartment.images && apartment.images.length > 0 && (
                            <img
                              src={apartment.images[0]}
                              alt=""
                              className="w-10 h-10 rounded object-cover"
                            />
                          )}
                          <div>
                            <span>{apartment.title}</span>
                            {apartment.featured && (
                              <Badge variant="secondary" className="ml-2 text-xs">Featured</Badge>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">{apartment.location}</TableCell>
                      <TableCell className="hidden md:table-cell">
                        ${apartment.price_monthly.toLocaleString()}/mo
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">{apartment.bedrooms}</TableCell>
                      <TableCell>
                        <Badge variant={apartment.available ? "default" : "secondary"}>
                          {apartment.available ? "Available" : "Unavailable"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal size={18} />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => window.open(`/apartments/${apartment.slug}`, "_blank")}>
                              <Eye size={16} className="mr-2" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEdit(apartment)}>
                              <Pencil size={16} className="mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toggleAvailability(apartment.id, apartment.available)}>
                              {apartment.available ? "Mark Unavailable" : "Mark Available"}
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleDelete(apartment.id)}
                              className="text-destructive"
                            >
                              <Trash2 size={16} className="mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ApartmentsManager;
