import { NotImplementedError } from "../extensions/index.js";

export default class BloomFilter {
  /**
   * @param {number} size - the size of the storage.
   */
  constructor(size = 100) {
    // Bloom filter size directly affects the likelihood of false positives.
    // The bigger the size the lower the likelihood of false positives.
    this.size = size;
    this.store = this.createStore(this.size);
  }

  /**
   * @param {string} item
   */
  insert(item) {
    const hashValues = this.getHashValues(item);
    hashValues.forEach((index) => this.store.setValue(index));
  }

  /**
   * @param {string} item
   * @return {boolean}
   */
  mayContain(item) {
    const hashValues = this.getHashValues(item);
    return hashValues.every((index) => this.store.getValue(index) === 1);
  }

  /**
   * Creates the data store for our filter.
   * We use this method to generate the store in order to
   * encapsulate the data itself and only provide access
   * to the necessary methods.
   *
   * @param {number} size
   * @return {Object}
   */
  createStore(size) {
    const storage = new Array(size).fill(0);

    return {
      getValue(index) {
        return storage[index];
      },
      setValue(index) {
        storage[index] = 1;
      },
    };
  }

  /**
   * @param {string} item
   * @return {number}
   */
  hash1(item) {
    let hash = 0;

    for (let i = 0; i < item.length; i++) {
      hash = (hash * 33 + item.charCodeAt(i)) >>> 0;
    }

    return hash % this.size;
  }

  /**
   * @param {string} item
   * @return {number}
   */
  hash2(item) {
    let hash = 5381;

    for (let i = 0; i < item.length; i++) {
      hash = (hash * 33 + item.charCodeAt(i)) >>> 0;
    }

    return hash % this.size;
  }

  /**
   * @param {string} item
   * @return {number}
   */
  hash3(item) {
    let hash = 0;

    for (let i = 0; i < item.length; i++) {
      hash = (hash * 31 + item.charCodeAt(i)) | 0;
    }

    return Math.abs(hash) % this.size;
  }

  /**
   * Runs all 3 hash functions on the input and returns an array of results.
   *
   * @param {string} item
   * @return {number[]}
   */
  getHashValues(item) {
    return [this.hash1(item), this.hash2(item), this.hash3(item)];
  }
}
