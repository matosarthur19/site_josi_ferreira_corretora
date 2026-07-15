"use client";

import { useMemo, useState } from "react";
import { ChevronDown, SearchIcon } from "lucide-react";
import PropertyCard from "@/components/ui/PropertyCard";
import { type Property } from "@/data/properties";

const priceRanges = [
  { label: "Qualquer valor", min: 0, max: Infinity },
  { label: "Até R$ 1.000.000", min: 0, max: 1_000_000 },
  { label: "R$ 1.000.000 – R$ 2.000.000", min: 1_000_000, max: 2_000_000 },
  { label: "R$ 2.000.000 – R$ 3.000.000", min: 2_000_000, max: 3_000_000 },
  { label: "Acima de R$ 3.000.000", min: 3_000_000, max: Infinity },
];

const selectClass =
  "w-full appearance-none rounded-[14px] border border-graphite/15 bg-white px-4 py-3 pr-10 font-sans text-sm text-graphite outline-none transition-colors focus:border-gold";

export default function PropertiesExplorer({ properties }: { properties: Property[] }) {
  const [type, setType] = useState("Todos");
  const [city, setCity] = useState("Todas");
  const [neighborhood, setNeighborhood] = useState("Todos");
  const [priceRangeIndex, setPriceRangeIndex] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const types = useMemo(() => ["Todos", ...new Set(properties.map((p) => p.type))], [properties]);
  const cities = useMemo(() => ["Todas", ...new Set(properties.map((p) => p.city))], [properties]);
  const neighborhoods = useMemo(() => {
    const filtered = city === "Todas" ? properties : properties.filter((p) => p.city === city);
    return ["Todos", ...new Set(filtered.map((p) => p.neighborhood))];
  }, [properties, city]);

  const filtered = useMemo(() => {
    const range = priceRanges[priceRangeIndex];
    return properties.filter((property) => {
      if (type !== "Todos" && property.type !== type) return false;
      if (city !== "Todas" && property.city !== city) return false;
      if (neighborhood !== "Todos" && property.neighborhood !== neighborhood) return false;
      if (property.price < range.min || property.price > range.max) return false;
      return true;
    });
  }, [properties, type, city, neighborhood, priceRangeIndex]);

  return (
    <div>
      <button
        type="button"
        onClick={() => setFiltersOpen((open) => !open)}
        className="mb-6 flex w-full items-center justify-between rounded-[14px] border border-graphite/15 px-5 py-3.5 font-sans text-sm font-semibold text-graphite lg:hidden"
      >
        Filtrar imóveis
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ${filtersOpen ? "rotate-180" : ""}`}
        />
      </button>

      <div
        className={`grid-cols-1 gap-4 sm:grid-cols-2 lg:grid lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-end lg:gap-4 ${
          filtersOpen ? "grid" : "hidden lg:grid"
        }`}
      >
        <label className="block">
          <span className="mb-2 block font-sans text-xs uppercase tracking-wider text-ink/60">
            Tipo
          </span>
          <span className="relative block">
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className={selectClass}
            >
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          </span>
        </label>

        <label className="block">
          <span className="mb-2 block font-sans text-xs uppercase tracking-wider text-ink/60">
            Cidade
          </span>
          <span className="relative block">
            <select
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setNeighborhood("Todos");
              }}
              className={selectClass}
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          </span>
        </label>

        <label className="block">
          <span className="mb-2 block font-sans text-xs uppercase tracking-wider text-ink/60">
            Bairro
          </span>
          <span className="relative block">
            <select
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className={selectClass}
            >
              {neighborhoods.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          </span>
        </label>

        <label className="block">
          <span className="mb-2 block font-sans text-xs uppercase tracking-wider text-ink/60">
            Preço
          </span>
          <span className="relative block">
            <select
              value={priceRangeIndex}
              onChange={(e) => setPriceRangeIndex(Number(e.target.value))}
              className={selectClass}
            >
              {priceRanges.map((range, index) => (
                <option key={range.label} value={index}>
                  {range.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          </span>
        </label>

        <button
          type="button"
          onClick={() => setFiltersOpen(false)}
          className="flex items-center justify-center gap-2 rounded-[14px] bg-graphite px-6 py-3 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-gold lg:h-[46px]"
        >
          <SearchIcon className="h-4 w-4" />
          Buscar
        </button>
      </div>

      <p className="mt-8 font-sans text-sm text-ink/50">
        {filtered.length} {filtered.length === 1 ? "imóvel encontrado" : "imóveis encontrados"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      ) : (
        <div className="mt-16 rounded-[14px] border border-dashed border-graphite/20 py-20 text-center">
          <p className="font-serif text-2xl text-graphite">Nenhum imóvel encontrado</p>
          <p className="mt-2 font-sans text-sm text-ink/60">
            Ajuste os filtros ou fale comigo pelo WhatsApp para uma busca personalizada.
          </p>
        </div>
      )}
    </div>
  );
}
