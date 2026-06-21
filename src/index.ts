type totalPriceParams = {
    price: number,
    discount: number,
    isInstallment: boolean,
    months: number
}

const totalPrice = ({ price, discount, isInstallment, months }: totalPriceParams): number => {
    const discountedPrice = price - (price * discount) / 100
    const installmentPrice = discountedPrice / months

    return isInstallment ? installmentPrice : discountedPrice
};

const price = totalPrice({ price: 100000, discount: 25, isInstallment: true, months: 12 });

console.log(price);