import Api from "./Api";

export const getInitialCashBalanceByDate = async (date) => {
    try {
        const response = await Api.get('/InitialCashBalance/balanceByDate', {
            params: {
                date
            }
        });
        return response.data;  // Will return the balance amount
    } catch (error) {
        console.error('Error fetching initial cash balance:', error);
        throw error;
    }
};
