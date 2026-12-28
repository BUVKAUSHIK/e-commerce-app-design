/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // The first catalog had six made-up products at /product/1 to /product/6.
  async redirects() {
    const oldCategories = ["Laptops", "Laptops", "Earbuds", "Monitors", "Keyboards", "Mice"]
    return oldCategories.flatMap((category, index) =>
      ["product", "checkout"].map((page) => ({
        source: `/${page}/${index + 1}`,
        destination: `/?category=${category}`,
        permanent: true,
      })),
    )
  },
}

export default nextConfig
