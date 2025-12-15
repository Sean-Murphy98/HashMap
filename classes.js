export class hashMap {
  constructor() {
    this.capacity = 16;
    this.loadFactor = 0.75;
    this.size = 0;
    this.table = [];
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
    this.#sizeChecker();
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
  has(key) {
    const index = this.hash(key);
    if (this.table[index]) {
      for (let i = 0; i < this.table[index].length; i++) {
        if (this.table[index][i][0] === key) {
          return true; // Key exists
        }
      }
    }
    return false; // Key does not exist
  }
  remove(key) {
    const index = this.hash(key);
    if (this.table[index]) {
      for (let i = 0; i < this.table[index].length; i++) {
        if (this.table[index][i][0] === key) {
          this.table[index].splice(i, 1); // Remove the key-value pair
          this.size--;
          return true;
        }
      }
    }
    return false;
  }
  length() {
    return this.size;
  }
  clear() {
    this.table = [];
    this.size = 0;
  }
  keys() {
    const keysArray = [];
    for (let i = 0; i < this.table.length; i++) {
      if (this.table[i]) {
        for (let j = 0; j < this.table[i].length; j++) {
          keysArray.push(this.table[i][j][0]);
        }
      }
    }
    return keysArray;
  }
  values() {
    const valsArray = [];
    for (let i = 0; i < this.table.length; i++) {
      if (this.table[i]) {
        for (let j = 0; j < this.table[i].length; j++) {
          valsArray.push(this.table[i][j][1]);
        }
      }
    }
    return valsArray;
  }
  entries() {
    const entries = [];
    for (let i = 0; i < this.table.length; i++) {
      if (this.table[i]) {
        for (let j = 0; j < this.table[i].length; j++) {
          entries.push([this.table[i][j][0], this.table[i][j][1]]);
        }
      }
    }
    return entries;
  }
  #sizeChecker() {
    if (this.size > this.capacity * this.loadFactor) {
      const entries = this.entries();
      this.clear();
      this.capacity *= 2;
      entries.forEach((entry) => {
        this.set(entry[0], entry[1]);
      });
    }
  }
}
