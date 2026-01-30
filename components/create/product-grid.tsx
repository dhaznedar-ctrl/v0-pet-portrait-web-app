'use client'

import Image from 'next/image'
import { Card } from '@/components/ui/card'
import { PRODUCTS, type ProductCategory } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface ProductGridProps {
  selectedProductId: string | null
  onSelect: (productId: string) => void
  categoryFilter?: ProductCategory
}

export function ProductGrid({ selectedProductId, onSelect, categoryFilter = 'pets' }: ProductGridProps) {
  const filteredProducts = PRODUCTS.filter(
    (product) => product.category === categoryFilter
  )

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4">
      {filteredProducts.map((product) => (
        <Card
          key={product.id}
          className={cn(
            'cursor-pointer overflow-hidden transition-all hover:shadow-lg group p-0 gap-0',
            selectedProductId === product.id && 'ring-2 ring-foreground'
          )}
          onClick={() => onSelect(product.id)}
        >
          {/* Frame wrapper for the ornate look */}
          <div className="p-2 sm:p-3 bg-[#f5f0e8]">
            <div className="relative aspect-[4/5] rounded border-2 sm:border-4 border-[#c5a356] shadow-inner overflow-hidden">
              {/* Gold frame inner shadow */}
              <div className="absolute inset-0 shadow-[inset_0_0_10px_rgba(0,0,0,0.3)] z-10 pointer-events-none" />
              
              {/* Placeholder for product image */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-pink-200 flex items-center justify-center">
                <span className="text-2xl sm:text-4xl opacity-30">
                  {product.category === 'family' ? 'Family' : product.category === 'kids' ? 'Kid' : 'Pet'}
                </span>
              </div>
            </div>
          </div>
          
          {/* Product info */}
          <div className="p-2 sm:p-3 bg-background">
            <h3 className="font-semibold text-xs sm:text-sm mb-0.5">{product.name}</h3>
            <p className="text-[10px] sm:text-xs text-muted-foreground line-clamp-2">
              {product.description}
            </p>
          </div>
        </Card>
      ))}
    </div>
  )
}
