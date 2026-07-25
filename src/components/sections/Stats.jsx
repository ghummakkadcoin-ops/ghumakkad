function Stats() {
  const stats = [
    {
      number: "500+",
      title: "Visitors",
    },

    {
      number: "10+",
      title: "Packages",
    },

    {
      number: "30+",
      title: "Resorts",
    },

    {
      number: "80+",
      title: "Happy Customers",
    },
  ]

  return (
    <section className="bg-[#111] text-white py-24 px-6 md:px-16">

      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-black rounded-3xl py-10 shadow-lg hover:scale-105 transition duration-300"
          >

            <h2 className="text-5xl font-bold text-yellow-400 mb-3">
              {item.number}
            </h2>

            <p className="text-gray-400 text-lg">
              {item.title}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Stats