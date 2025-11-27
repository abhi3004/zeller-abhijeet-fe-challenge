import { useState, useEffect } from "react";
import { GraphQLResult } from "@aws-amplify/api-graphql";
import { client } from "../lib/client";
import { ListZellerCustomers } from "../graphql/queries";

export interface Customer {
    id: string;
    name: string;
    email: string;
    role: string;
}
interface ZellerCustomerData {
    listZellerCustomers: {
        items: Customer[];
    };
}
export const useCustomers = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const response = (await client.graphql({
                    query: ListZellerCustomers,
                })) as GraphQLResult<ZellerCustomerData>;

                if (response.data) {
                    const customers = response.data.listZellerCustomers.items;
                    setCustomers(customers as Customer[]);
                }
            }
            catch (err) {
                setError(err as Error);
            } finally {
                setLoading(false);
            }
        };

        fetchCustomers();
    }, []);

    return { customers, loading, error };
};
