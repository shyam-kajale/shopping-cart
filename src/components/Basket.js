import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    removeItem,
    addItem,
    selectCartItems,
    selectTotals,
} from "../features/cart/cartSlice";

const Basket = () => {
    const dispatch = useDispatch();
    const items = useSelector(selectCartItems);
    const totals = useSelector(selectTotals);

    return (
        <div className="p-4 bg-white shadow rounded">
            <h2 className="text-lg font-bold mb-2">Basket</h2>
            {items.map((item) => {
                const itemSaving = totals.itemSavings[item.id] || 0;
                const itemTotalBefore = (item.price * item.quantity).toFixed(2);
                const itemTotalAfter = (item.price * item.quantity - itemSaving).toFixed(2);

                return (
                    <div key={item.id} className="mb-4 border-b pb-2 text-base">
                        <div className="flex justify-between">
                            <span>{item.name}</span>
                            <span>£ {item.price.toFixed(2)}</span>

                            <div className="flex items-center mt-1">
                                <button
                                    className="bg-blue-500 text-white w-5 h-8 flex items-center justify-center rounded-md hover:bg-blue-600"
                                    onClick={() => dispatch(addItem(item))}
                                >
                                    +
                                </button>
                                <span className="px-4">{item.quantity}</span>
                                <button
                                    className="w-5 h-8 flex items-center justify-center rounded-md border-2 border-blue-400 text-black hover:bg-blue-50"
                                    onClick={() => dispatch(removeItem(item.id))}
                                >
                                    -
                                </button>
                            </div>
                        </div>

                        <div className="text-base text-gray-600 text-right  border-b mt-2 mb-2">
                            Item price £{item.price.toFixed(2)} × {item.quantity} = £{itemTotalBefore}
                        </div>

                        {itemSaving > 0 && (
                            <div className="text-base text-red-500 text-right  border-b mb-2">
                                Savings £{itemSaving.toFixed(2)}
                            </div>
                        )}

                        <div className="text-base text-gray-800 font-medium text-right">
                            Item cost £{itemTotalAfter}
                        </div>
                    </div>
                );
            })}


            <div className="mt-4 text-base">
                <div className="flex justify-between">
                    <span>Sub Total:</span>
                    <span>£ {totals.subTotal}</span>
                </div>
                <div className="flex justify-between">
                    <span>Savings:</span>
                    <span>£ {totals.savings}</span>
                </div>
                <div className="flex justify-between font-medium">
                    <span>Total Amount: </span>
                    <span>£ {totals.total}</span>
                </div>
            </div>
        </div>
    );
};

export default Basket;
