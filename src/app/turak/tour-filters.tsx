"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const difficulties = [
  { value: "all", label: "Összes nehézség" },
  { value: "Könnyű", label: "Könnyű" },
  { value: "Közepes", label: "Közepes" },
  { value: "Haladó", label: "Haladó" },
];

export function TourFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

  const [search, setSearch] = useState(searchParams.get("kereses") || "");
  const [difficulty, setDifficulty] = useState(
    searchParams.get("nehezseg") || "all"
  );
  const [minPrice, setMinPrice] = useState(searchParams.get("min_ar") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("max_ar") || "");

  const applyFilters = useCallback(() => {
    const params = new URLSearchParams();

    if (search) params.set("kereses", search);
    if (difficulty && difficulty !== "all") params.set("nehezseg", difficulty);
    if (minPrice) params.set("min_ar", minPrice);
    if (maxPrice) params.set("max_ar", maxPrice);

    router.push(`/turak?${params.toString()}`);
    setIsOpen(false);
  }, [search, difficulty, minPrice, maxPrice, router]);

  const clearFilters = useCallback(() => {
    setSearch("");
    setDifficulty("all");
    setMinPrice("");
    setMaxPrice("");
    router.push("/turak");
    setIsOpen(false);
  }, [router]);

  const hasActiveFilters =
    search || difficulty !== "all" || minPrice || maxPrice;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div className="space-y-2">
        <Label htmlFor="search">Keresés</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="search"
            placeholder="Túra neve, helyszín..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
          />
        </div>
      </div>

      <Separator />

      {/* Difficulty */}
      <div className="space-y-2">
        <Label>Nehézségi szint</Label>
        <Select value={difficulty} onValueChange={setDifficulty}>
          <SelectTrigger>
            <SelectValue placeholder="Válassz nehézséget" />
          </SelectTrigger>
          <SelectContent>
            {difficulties.map((d) => (
              <SelectItem key={d.value} value={d.value}>
                {d.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-4">
        <Label>Ár (Ft)</Label>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label htmlFor="minPrice" className="text-xs text-muted-foreground">
              Min
            </Label>
            <Input
              id="minPrice"
              type="number"
              placeholder="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="maxPrice" className="text-xs text-muted-foreground">
              Max
            </Label>
            <Input
              id="maxPrice"
              type="number"
              placeholder="500000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Actions */}
      <div className="flex flex-col gap-2">
        <Button onClick={applyFilters}>Szűrés alkalmazása</Button>
        {hasActiveFilters && (
          <Button variant="outline" onClick={clearFilters}>
            <X className="mr-2 h-4 w-4" />
            Szűrők törlése
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Filters */}
      <Card className="hidden lg:block">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <SlidersHorizontal className="h-5 w-5" />
            Szűrők
          </CardTitle>
        </CardHeader>
        <CardContent>
          <FilterContent />
        </CardContent>
      </Card>

      {/* Mobile Filters */}
      <div className="lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Szűrők
              {hasActiveFilters && (
                <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                  Aktív
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px]">
            <div className="py-6">
              <h2 className="mb-6 font-montserrat text-lg font-semibold">
                Szűrők
              </h2>
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
