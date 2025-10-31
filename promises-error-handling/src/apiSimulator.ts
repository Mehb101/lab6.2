import { NetworkError, DataError } from "./error-handling";

export const fetchProductCatalog = (): Promise<{ id: number; name: string; price: number }[]> => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (Math.random() < 0.8) {
        resolve([
            { id: 1, name: "Laptop", price: 1200 },
            { id: 2, name: "Headphones", price: 200 },
        ]);
        } else {
        reject(new NetworkError ("Failed to fetch product catalog"));
        }
    }, 1000);
    });
};

export const fetchProductReviews = (productId: number): Promise<{productId: number; review: string;}[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve([
          { productId, review: "Excellent quality!" },
          { productId, review: "Worth the price." },
        ]);
      } else {
        reject(new DataError(`Failed to fetch reviews for product ID ${productId}`));
      }
    }, 1500);
  });
};


export const fetchSalesReport = (): Promise<{totalSales: number; unitsSold: number; averagePrice: number;}> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve({
          totalSales: 15000,
          unitsSold: 120,
          averagePrice: 125,
        });
      } else {
        reject(new NetworkError("Failed to fetch sales report"));
      }
    }, 1200);
  });
};
