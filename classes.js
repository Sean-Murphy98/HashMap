export class hashMap {
  constructor() {
    this.capacity = 16;
    this.loadFactor = 0.75;
    this.size = 0;
    this.buckets = [];
  }
  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
      hashCode = hashCode % this.capacity;
    }

    return hashCode;
  }
  set(key, value) {
    const index = this.hash(key);
    // Handle collision by storing an array/linked list if needed
    if (!this.table[index]) {
      this.table[index] = [];
    }
    // Check for existing key to update value
    for (let i = 0; i < this.table[index].length; i++) {
      if (this.table[index][i][0] === key) {
        this.table[index][i][1] = value; // Update existing value
        return;
      }
    }
    this.table[index].push([key, value]); // Add new key-value pair
    this.size++;
  }
  get(key) {
    const index = this.hash(key);
    if (this.table[index]) {
      for (let i = 0; i < this.table[index].length; i++) {
        if (this.table[index][i][0] === key) {
          return this.table[index][i][1]; // Return the value
        }
      }
    }
    return null; // Key not found
  }
}
