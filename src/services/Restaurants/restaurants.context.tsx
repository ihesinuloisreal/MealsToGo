import { createContext, ReactNode, useEffect, useState } from "react";
import {
  RestaurantServices,
  restaurantsTransformed,
} from "./restaurants.service";

type Restaurant = {
  name: string;
  icon: string;
  photos: string[];
  vicinity: string;
  isOpenNow: boolean;
  userRatingsTotal: number;
  isClosedTemporarily: boolean;
};

type RestaurantsResponse = {
  results: Restaurant[];
  status: string;
};

interface RestaurantContextType {
  restaurants: any[];
  isLoading: boolean;
  error: null;
}

interface RestaurantProviderProps {
  children: ReactNode;
}

export const RestaurantContext = createContext<RestaurantContextType>({
  restaurants: [],
  isLoading: false,
  error: null,
});

export const RestaurantContextProvider = ({
  children,
}: RestaurantProviderProps) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const retreaveRestaurants = () => {
    setIsLoading(true);
    setTimeout(() => {
      RestaurantServices()
        .then(restaurantsTransformed)
        .then((data: RestaurantsResponse) => {
          setRestaurants(data.results);
          setIsLoading(false);
          console.log("Record retrieved");
        })
        .catch((err) => {
          setIsLoading(false);
          setError(err);
        });
    }, 2000);
  };

  useEffect(() => {
    retreaveRestaurants();
  }, []);
  return (
    <RestaurantContext.Provider
      value={{
        restaurants,
        isLoading,
        error,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};
