import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Eye, Search, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  DialogTrigger,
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
  const [formImages, setFormImages] = useState<string[]>([]);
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
  });

  useEffect(() => {
    fetchApartments();
  }, []);

  const fetchApartments = async () => {
    const { data, error } = await supabase
      .from("apartments")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast({ title: "Error", description: "Failed to fetch apartments", variant: "destructive" });
    } else {
      setApartments(data || []);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const apartmentData = {
      title: formData.title,
      slug: formData.slug || formData.title.toLowerCase().replace(/\s+/g, "-"),
      location: formData.location,
      bedrooms: formData.bedrooms,
      bathrooms: formData.bathrooms,
      size_sqft: formData.size_sqft ? parseInt(formData.size_sqft) : null,
      price_monthly: parseInt(formData.price_monthly),
      available: formData.available,
      featured: formData.featured,
      description: formData.description,
      amenities: formData.amenities.split(",").map((a) => a.trim()).filter(Boolean),
      images: formImages,
    };

    if (editingApartment) {
      const { error } = await supabase
        .from("apartments")
        .update(apartmentData)
        .eq("id", editingApartment.id);

      if (error) {
        toast({ title: "Error", description: "Failed to update apartment", variant: "destructive" });
      } else {
        toast({ title: "Success", description: "Apartment updated successfully" });
        fetchApartments();
      }
    } else {
      const { error } = await supabase.from("apartments").insert([apartmentData]);

      if (error) {
        toast({ title: "Error", description: "Failed to create apartment", variant: "destructive" });
      } else {
        toast({ title: "Success", description: "Apartment created successfully" });
        fetchApartments();
      }
    }

    setIsDialogOpen(false);
    resetForm();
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
    });
    setFormImages(apartment.images || []);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("apartments").delete().eq("id", id);

    if (error) {
      toast({ title: "Error", description: "Failed to delete apartment", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Apartment deleted successfully" });
      fetchApartments();
    }
  };

  const toggleAvailability = async (id: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from("apartments")
      .update({ available: !currentStatus })
      .eq("id", id);

    if (!error) {
      fetchApartments();
    }
  };

  const resetForm = () => {
    setEditingApartment(null);
    setFormImages([]);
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
            Apartments
          </h2>
          <p className="text-muted-foreground">Manage your property listings</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus size={18} />
              Add Apartment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingApartment ? "Edit Apartment" : "Add New Apartment"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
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
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Price (Monthly)</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price_monthly}
                    onChange={(e) => setFormData({ ...formData, price_monthly: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bedrooms">Bedrooms</Label>
                  <Input
                    id="bedrooms"
                    type="number"
                    min="0"
                    value={formData.bedrooms}
                    onChange={(e) => setFormData({ ...formData, bedrooms: parseInt(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bathrooms">Bathrooms</Label>
                  <Input
                    id="bathrooms"
                    type="number"
                    min="0"
                    value={formData.bathrooms}
                    onChange={(e) => setFormData({ ...formData, bathrooms: parseInt(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="size">Size (sq ft)</Label>
                  <Input
                    id="size"
                    type="number"
                    value={formData.size_sqft}
                    onChange={(e) => setFormData({ ...formData, size_sqft: e.target.value })}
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
                />
              </div>
              <div className="space-y-2">
                <Label>Images</Label>
                <ImageUploader
                  images={formImages}
                  onImagesChange={setFormImages}
                  maxImages={10}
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
                <Button type="submit">
                  {editingApartment ? "Update" : "Create"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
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
                          {apartment.title}
                          {apartment.featured && (
                            <Badge variant="secondary" className="text-xs">Featured</Badge>
                          )}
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
