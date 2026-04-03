function Testimonials() {

  // testimonialsData - array of customer review objects

  const testimonialsData = [
    {
      id: 1,
      name: "Arjun Sharma",
      role: "CEO at TechCorp India",
      avatar: "A",
      avatarColor: "bg-blue-500",
      review:
        "SwiftSaaS completely transformed how we track our revenue. The dashboard is incredibly intuitive and our whole team was onboarded in less than a day. Best investment we made this year.",
      rating: 5,
    },
    {
      id: 2,
      name: "Priya Nair",
      role: "Founder at Design Studio",
      avatar: "P",
      avatarColor: "bg-purple-500",
      review:
        "I tried 4 other SaaS analytics tools before finding SwiftSaaS. Nothing comes close to the level of detail and ease of use. The customer management feature alone is worth the price.",
      rating: 5,
    },
    {
      id: 3,
      name: "Karthik Rajan",
      role: "CTO at StartupX",
      avatar: "K",
      avatarColor: "bg-green-500",
      review:
        "As a technical founder I care about performance. SwiftSaaS loads instantly, never goes down, and the API integrations work flawlessly. Highly recommend for any SaaS team.",
      rating: 5,
    },
    {
      id: 4,
      name: "Sneha Menon",
      role: "Product Manager at Zoho",
      avatar: "S",
      avatarColor: "bg-pink-500",
      review:
        "The pricing analytics helped us identify that our Enterprise plan was underpriced. We raised prices by 30% and barely lost any customers. That insight paid for years of subscription.",
      rating: 5,
    },
    {
      id: 5,
      name: "Vikram Patel",
      role: "Head of Growth at SaaS Co",
      avatar: "V",
      avatarColor: "bg-orange-500",
      review:
        "Our churn rate dropped from 8% to 2.4% after we started using SwiftSaaS. Being able to see which customers are at risk of cancelling before they do is a game changer.",
      rating: 5,
    },
    {
      id: 6,
      name: "Deepa Krishnan",
      role: "CEO at Creative Agency",
      avatar: "D",
      avatarColor: "bg-teal-500",
      review:
        "The support team is exceptional. Any time I had a question they responded within minutes. The product keeps getting better with every update. Absolutely love SwiftSaaS.",
      rating: 5,
    },
  ]

  // StarRating component - renders gold star emojis
  // rating prop - number of stars to show (1-5)

  const StarRating = ({ rating }) => (
    <div className="flex gap-0.5">
      {Array.from({ length: rating }).map((_, i) => (
        <span key={i} className="text-yellow-400 text-sm">★</span>
      ))}
    </div>
  )

  return (

    <section id="testimonials" className="section-padding bg-white">

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}

        <div className="text-center mb-16">
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Loved by thousands of teams
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our customers
            say about SwiftSaaS.
          </p>
        </div>

        {/* TESTIMONIALS GRID */}
  
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonialsData.map((testimonial) => (
            <div
              key={testimonial.id}
              className="card hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">

                {/* AVATAR CIRCLE */}

                <div className={`${testimonial.avatarColor} w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {testimonial.avatar}
                </div>

                {/* NAME AND ROLE */}

                <div>

                  <p className="font-bold text-gray-900 text-sm">
                    {testimonial.name}
                  </p>
            
                  <p className="text-gray-400 text-xs">
                    {testimonial.role}
                  </p>

                </div>
              </div>

              {/* STAR RATING */}

              <div className="mb-3">
                <StarRating rating={testimonial.rating} />
              </div>

              {/* REVIEW TEXT */}

              <p className="text-gray-600 text-sm leading-relaxed italic">
                "{testimonial.review}"
              </p>

            </div>
          ))}

        </div>

        {/* BOTTOM STATS ROW */}

        <div className="mt-20 pt-16 border-t border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { number: "10,000+", label: "Happy customers" },
            { number: "4.9/5", label: "Average rating" },
            { number: "99.9%", label: "Uptime guarantee" },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-4xl font-extrabold text-brand-600">
                {stat.number}
              </p>
              <p className="text-gray-500 mt-2">{stat.label}</p>
            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Testimonials