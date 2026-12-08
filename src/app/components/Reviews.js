import ReviewCard from './ReviewCard.js'
import Carousel from './Carousel.js'

export default async function Reviews({
  autoScroll = false,
  minStars = 4,
  autoScrollInterval = 500
}) {
  const id = '2190a137-ae96-4965-a6dd-946ce564ede7'

  const response = await fetch(
    `https://featurable.com/api/v2/widgets/${id}`,
    { next: { revalidate: 3600 } }
  )

  if (!response.ok) {
    return <p>Unable to load reviews.</p>
  }

  const data = await response.json()

  if (!data.success || !data.widget) {
    return <p>Unable to load reviews.</p>
  }

  const { widget } = data
  const { gbpLocationSummary } = widget

  const rating = Math.max(
    0,
    Math.min(5, Number(gbpLocationSummary?.rating) || 0)
  )

  const reviewsCount = gbpLocationSummary?.reviewsCount

  const reviews = widget.reviews.map(review => ({
    reviewId: review.id,
    reviewer: {
      displayName: review.author?.name || 'Anonymous',
      profilePhotoUrl: review.author?.avatarUrl || '',
      isAnonymous: !review.author?.name
    },
    starRating: review.rating.value,
    comment: review.text || '',
    createTime: review.publishedAt,
    updateTime: review.publishedAt
  }))

  return (
    <section className="relative bg-[#F8F7F4] px-[5vw] py-16 lg:py-24">

      {/* Section Header */}
      <div className="mb-10">

        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">

          {/* Heading */}
          <div className="flex-1">

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#092477]">
              The Elite Experience
            </p>

            <h2 className="font-serif text-[clamp(2.5rem,5vw,5rem)] leading-[1.05] tracking-[-0.04em] text-[#07132D]">
              Our reputation
              <span className="block italic text-[#092477]">
                speaks for itself.
              </span>
            </h2>

            <p className="mt-5 max-w-xl font-serif text-lg italic text-slate-600">
              Hear from the people who have made us part of their most memorable moments.
            </p>

          </div>

          {/* Google Rating Summary */}
          {gbpLocationSummary && (
            <div className="flex shrink-0 flex-col items-center justify-center gap-4 border-t border-[#B8C2D0] px-8 py-6 lg:min-w-80 lg:border-t-0 lg:border-l lg:px-12">

              {/* Google Branding */}
              <div className="flex items-center gap-3">
                <img
                  src="/images/Google_Favicon_2025.svg"
                  alt=""
                  className="size-7"
                />

                <span className="text-sm font-medium uppercase tracking-[0.15em] text-[#07132D]">
                  Google Reviews
                </span>
              </div>

              {/* Numerical Rating */}
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-6xl leading-none tracking-tight text-[#07132D]">
                  {rating.toFixed(1)}
                </span>

                <span className="font-serif text-xl text-slate-500">
                  / 5.0
                </span>
              </div>

              {/* Fractional Star Rating */}
              <span
                role="img"
                aria-label={`${rating} out of 5 stars`}
                className="relative inline-block whitespace-nowrap text-3xl leading-none tracking-widest"
              >
                <span
                  aria-hidden="true"
                  className="text-[#B8C2D0]"
                >
                  ★★★★★
                </span>

                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-[#B89648]"
                  style={{
                    width: `${(rating / 5) * 100}%`
                  }}
                >
                  ★★★★★
                </span>
              </span>

              {/* Total Ratings */}
              {reviewsCount != null && (
                <p className="text-sm tracking-wide text-slate-500">
                  Based on{' '}
                  <span className="font-semibold text-[#07132D]">
                    {Number(reviewsCount).toLocaleString('en-US')}
                  </span>
                  {' '}ratings
                </p>
              )}

            </div>
          )}

        </div>

        {/* Decorative Divider */}
        <div className="mt-10 h-px w-full bg-linear-to-r from-[#092477] via-[#B8C2D0] to-transparent" />

      </div>

      {/* Reviews Carousel */}
      <Carousel
        autoScroll={autoScroll}
        cards={reviews
          // .filter(review => review.starRating >= minStars)
          .map(review => (
            <ReviewCard
              key={review.reviewId}
              profileImage={review.reviewer.profilePhotoUrl}
              name={review.reviewer.displayName}
              stars={review.starRating}
              date={review.createTime}
              description={review.comment}
            />
          ))}
      />

    </section>
  )
}
