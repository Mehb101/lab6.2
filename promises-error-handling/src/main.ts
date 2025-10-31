import { fetchProductCatalog, fetchProductReviews, fetchSalesReport } from "./apiSimulator";
import { NetworkError, DataError } from "./error-handling";

const runSimulation = async (): Promise<void> => {
  

  try {
    
    const catalog = await fetchProductCatalog();
    console.log("Product Catalog:", catalog);
    const reviews = await fetchProductReviews(catalog[0].id);
    console.log(`Reviews for product ID ${catalog[0].id}:`, reviews);
    const report = await fetchSalesReport();
    console.log("Sales Report:", report);

  } catch (error) {
    if (error instanceof NetworkError) {
      console.error("Network issue:", error.message);
    } else if (error instanceof DataError) {
      console.error("Data issue:", error.message);
    } else {
      console.error("Unknown error:", error);
    }
  } finally {
    console.log("\nSimulation complete. ");
  }
};

runSimulation();
