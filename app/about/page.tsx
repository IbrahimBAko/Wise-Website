import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-12 text-green-800">About Belushi&apos;s Farm</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        <div className="relative h-[400px]">
          <Image src="/team/belushi-farm.jpeg" alt="Our Farm" fill className="object-cover rounded-lg" />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4 text-green-800">Our Story</h2>
          <p className="text-gray-700 mb-4">
            Belushi's Farm is the premium house brand of Belushi's Farm sold at select dispensaries across the USA. On
            our farm in Oregon premium sungrown genetics are cultivated, hand harvested and cured by a core seven person
            team. Across the country similar premium genetics are grown by our hand picked partners in each state to
            ensure our dedication to quality is replicated. Flower, pre-rolls, vapes and edibles make up the Belushi's
            Farm product offering.
          </p>
          <p className="text-gray-700">
            Our commitment to excellence ensures that every product that leaves our farm meets the highest standards. We
            take pride in our work and are dedicated to providing our customers with the best possible experience.
          </p>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-2xl font-bold mb-6 text-center text-green-800">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-3 text-green-800">{value.title}</h3>
              <p className="text-gray-700">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6 text-center text-green-800">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="relative h-40 w-40 mx-auto mb-4 rounded-full overflow-hidden">
                <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
              </div>
              <h3 className="text-xl font-bold mb-1 text-green-800">{member.name}</h3>
              <p className="text-gray-600 mb-3">{member.role}</p>
              <p className="text-gray-700">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const values = [
  {
    title: "Quality",
    description: "We are committed to producing the highest quality products, with no compromises.",
  },
  {
    title: "Sustainability",
    description: "Our farming practices are designed to protect and preserve the environment for future generations.",
  },
  {
    title: "Community",
    description: "We believe in giving back to the community and supporting local initiatives.",
  },
]

const team = [
  {
    name: "John Smith",
    role: "Founder & CEO",
    bio: "John founded Belushi's Farm with a vision for quality and sustainability.",
    image: "/team/john-smith.jpeg",
  },
  {
    name: "Sarah Johnson",
    role: "Head of Operations",
    bio: "Sarah ensures that everything runs smoothly at Belushi's Farm.",
    image: "/team/sarah-johnson.jpeg",
  },
  {
    name: "Michael Brown",
    role: "Lead Farmer",
    bio: "Michael brings years of farming experience to Belushi's Farm.",
    image: "/team/micheal-brown.jpeg",
  },
  {
    name: "Emily Davis",
    role: "Customer Relations",
    bio: "Emily is dedicated to providing the best customer experience.",
    image: "/team/emily-davies.jpeg",
  },
]
