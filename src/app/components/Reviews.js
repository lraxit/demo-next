import { Section, SectionHeading, SectionLabel, SectionText } from '@/app/components/Section'
import ReviewCard from './ReviewCard.js'
import Carousel from './Carousel.jsx'
import Divider from './Divider'

export default async function Reviews({ autoScroll = false, minStars = 4, autoScrollInterval = 500 }) {
  const id = '2190a137-ae96-4965-a6dd-946ce564ede7'

  const response = await fetch(`https://featurable.com/api/v2/widgets/${id}`, { next: { revalidate: 3600 } })

  if (!response.ok) {
    return <p>Unable to load reviews.</p>
  }

  const data = await response.json()

  if (!data.success || !data.widget) {
    return <p>Unable to load reviews.</p>
  }

  const { widget } = data
  const { gbpLocationSummary } = widget

  const rating = Math.max(0, Math.min(5, Number(gbpLocationSummary?.rating) || 0))

  const reviewsCount = gbpLocationSummary?.reviewsCount

  const reviews = widget.reviews.map((review) => ({
    reviewId: review.id,
    reviewer: {
      displayName: review.author?.name || 'Anonymous',
      profilePhotoUrl: review.author?.avatarUrl || '',
      isAnonymous: !review.author?.name,
    },
    starRating: review.rating.value,
    comment: review.text || '',
    createTime: review.publishedAt,
    updateTime: review.publishedAt,
  }))

  return (
    <div className="bg-[#F8F7F4]">
      <Section className="relative">
        <div className="mb-10">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
            {/* Heading */}
            <div className="flex-1">
              <SectionLabel>The Elite Experience</SectionLabel>

              <SectionHeading title="Check out our" subtitle="Reviews" />

              <SectionText>
                <p className="mt-5 max-w-xl font-serif text-lg italic">
                  Hear from the people who have made us part of their most memorable moments.
                </p>
              </SectionText>
            </div>

            {/* Google rating summary */}
            {gbpLocationSummary && (
              <div className="flex shrink-0 flex-col items-center justify-center gap-4 border-t border-divider px-8 py-6 lg:min-w-80 lg:border-t-0 lg:border-l lg:px-12">
                <div className="flex items-center gap-3">
                  <img src="/images/Google_Favicon_2025.svg" alt="" className="size-7" />

                  <span className="text-sm font-medium uppercase tracking-widest text-primary-dark">
                    Google Reviews
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-6xl leading-none tracking-tight text-primary-dark">{rating.toFixed(1)}</span>

                  <span className="text-xl text-slate-500">/ 5.0</span>
                </div>

                {/* Fractional stars */}
                <span
                  role="img"
                  aria-label={`${rating} out of 5 stars`}
                  className="relative inline-block whitespace-nowrap text-3xl leading-none tracking-widest"
                >
                  <span aria-hidden="true" className="text-divider">
                    ★★★★★
                  </span>

                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-yellow-600"
                    style={{ width: `${(rating / 5) * 100}%` }}
                  >
                    ★★★★★
                  </span>
                </span>

                {reviewsCount != null && (
                  <p className="text-sm tracking-wide text-slate-500">
                    Based on{' '}
                    <span className="font-semibold text-primary-dark">
                      {Number(reviewsCount).toLocaleString('en-US')}
                    </span>{' '}
                    ratings
                  </p>
                )}
              </div>
            )}
          </div>

          <Divider className="mt-10" />
        </div>

        {/* Reviews carousel */}
        <Carousel
autoScroll = {true}
pauseOnHover = {false}
                  cards={reviews
                      // .filter(review => review.starRating >= minStars)
                      .map((review) => (
                          <ReviewCard
                              key={review.reviewId}
                              profileImage={review.reviewer.profilePhotoUrl}
                              name={review.reviewer.displayName}
                              stars={review.starRating}
                              date={review.createTime}
                              description={review.comment} />
                      ))} images={undefined} children={undefined}        />
      </Section>
    </div>
  )
}
