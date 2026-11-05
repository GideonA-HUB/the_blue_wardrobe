import React from 'react'

type DesignCardBadgesProps = {
  isPreorder?: boolean
  hasDiscount?: boolean
  discountPercentage?: number
  totalStock?: number
}

/**
 * Product-card status badges. Preorder stays top-left and out-of-stock
 * stays top-right. A discount moves to the bottom when either is present.
 */
export default function DesignCardBadges({
  isPreorder = false,
  hasDiscount = false,
  discountPercentage = 0,
  totalStock = 1,
}: DesignCardBadgesProps) {
  const outOfStock = totalStock === 0
  const showDiscount = Boolean(hasDiscount && discountPercentage > 0)

  const pill =
    'pointer-events-none whitespace-nowrap rounded-full px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-white sm:px-2 sm:py-1 sm:text-xs'

  return (
    <>
      {isPreorder && (
        <div
          className={`absolute left-2 top-2 z-10 truncate border border-white/25 bg-blue-wardrobe-dark/90 backdrop-blur-sm sm:left-3 sm:top-3 ${
            outOfStock ? 'max-w-[52%]' : 'max-w-[70%]'
          } ${pill}`}
        >
          Preorder Dress
        </div>
      )}

      {showDiscount && (
        <div
          className={`${
            isPreorder || outOfStock
              ? 'absolute bottom-2 left-2 z-10 sm:bottom-3 sm:left-3'
              : 'absolute left-2 top-2 z-10 sm:left-3 sm:top-3'
          } bg-red-600 ${pill}`}
        >
          {discountPercentage}% OFF
        </div>
      )}

      {outOfStock && (
        <div className={`absolute right-2 top-2 z-10 sm:right-3 sm:top-3 bg-red-700 ${pill}`}>
          <span className="sm:hidden">SOLD OUT</span>
          <span className="hidden sm:inline">OUT OF STOCK</span>
        </div>
      )}
    </>
  )
}
