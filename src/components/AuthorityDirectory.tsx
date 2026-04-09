import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, User, Building2 } from "lucide-react";
import { PUBLIC_AUTHORITIES, CATEGORIES, STATES } from "@/data/authorities";

const AuthorityDirectory = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [state, setState] = useState("All");

  const filtered = PUBLIC_AUTHORITIES.filter((a) => {
    const matchesSearch =
      !search ||
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.department.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || a.category === category;
    const matchesState = state === "All" || a.state === state;
    return matchesSearch && matchesCategory && matchesState;
  });

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          Public Authority Directory
        </h1>
        <p className="text-muted-foreground mt-2">
          Find the correct Public Information Officer (PIO) for your RTI request
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search authority or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full md:w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={state} onValueChange={setState}>
          <SelectTrigger className="w-full md:w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            {STATES.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <p className="text-sm text-muted-foreground mb-4">{filtered.length} authorities found</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((auth) => (
          <Card key={auth.id} className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground">{auth.name}</h3>
                <p className="text-sm text-muted-foreground">{auth.department}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  {auth.address}
                </div>
                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                  <User className="w-3 h-3" />
                  PIO: {auth.pioName} — {auth.pioDesignation}
                </div>
                <div className="flex gap-2 mt-3">
                  <Badge variant="secondary">{auth.state}</Badge>
                  <Badge variant="secondary">{auth.category}</Badge>
                  <Badge variant={auth.complianceRate >= 75 ? "default" : "secondary"}>
                    {auth.complianceRate}% compliance
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AuthorityDirectory;
