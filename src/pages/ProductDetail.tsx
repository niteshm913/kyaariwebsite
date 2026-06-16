import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { categories } from "@/lib/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Product3DViewer from "@/components/Product3DViewer";

export default function ProductDetail() {
  const { categoryId, productId } = useParams<{ categoryId: string; productId: string }>();

  const category = categories.find((c) => c.id === categoryId);
  const product = category?.products.find((p) => p.id === productId);

  if (!category || !product) {
    return <Navigate to="/#products" replace />;
  }

  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="flex-1 pt-32 pb-20">
        <div className="container mx-auto px-4">
          <Link 
            to="/#products" 
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft size={16} /> Back to Products
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* 3D Viewer */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <Product3DViewer config={product.config3D} />
            </motion.div>

            {/* Product Details */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col"
            >
              <div className="mb-4">
                <span className="px-3 py-1 text-xs font-semibold tracking-wider text-secondary uppercase bg-secondary/10 rounded-full">
                  {category.title}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display text-foreground mb-6">
                {product.name}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 font-light">
                {product.description}
              </p>
              
              <div className="bg-card p-6 rounded-2xl border border-border shadow-card mb-10">
                <h3 className="text-lg font-medium text-foreground mb-4">Why choose our {product.name}?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={18} />
                    <span className="text-muted-foreground text-sm">Sourced directly from premium growing regions.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={18} />
                    <span className="text-muted-foreground text-sm">{category.highlight}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={18} />
                    <span className="text-muted-foreground text-sm">Strict quality control and international export standards.</span>
                  </li>
                </ul>
              </div>

              <div className="flex gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-base font-medium text-primary-foreground shadow-glow-primary hover:bg-primary/90 transition-all duration-300 hover:-translate-y-1"
                >
                  Contact for Order
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
