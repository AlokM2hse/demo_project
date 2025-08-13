export const cartController = {
  addProduct: (currentCartItems, productToAdd) => {
    const existingItem = currentCartItems.find(item => item.id === productToAdd.id);

    if (existingItem) {
      return currentCartItems.map(item =>
        item.id === productToAdd.id
          ? { ...item }
          : item
      );
    }

    return [...currentCartItems, { ...productToAdd, quantity: 1 }];
  },

  removeProduct: (currentCartItems, productIdToRemove) => {
    return currentCartItems.filter(item => item.id !== productIdToRemove);
  },

  calculateTotal: (currentCartItems) => {
    return currentCartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }
};
