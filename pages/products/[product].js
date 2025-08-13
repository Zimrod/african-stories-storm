import { products } from '../../data/products'
import ProductSection from '@/components/ProductSection'

function ProductPage({ productData }) {  
  // Add safety check
  if (!productData) {
    return (
      <div className="min-h-screen py-12 sm:pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p>Sorry, the product you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 sm:pt-20">
      <ProductSection productData={productData} />
    </div>
  )
}

export async function getStaticPaths() {
  // Add safety check for products array
  if (!products || !Array.isArray(products)) {
    return {
      paths: [],
      fallback: false,
    }
  }

  // Get all product handles from the flattened structure
  const paths = products
    .filter(product => product && product.handle) // Filter out invalid products
    .map((product) => ({
      params: { product: product.handle }
    }))

  return {
    paths,
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  // Add safety checks
  if (!params || !params.product || !products || !Array.isArray(products)) {
    return {
      notFound: true
    }
  }

  // Find the product by handle in the flattened array
  const productData = products.find(p => p && p.handle === params.product)

  if (!productData) {
    return {
      notFound: true
    }
  }

  return {
    props: {
      productData,
    },
  }
}

export default ProductPage
