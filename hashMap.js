class HashMap {
  constructor() {
    this.loadFactor = 0.75
    this.capacity = 16
    this.length = 0
    this.buckets = new Array(this.capacity)
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  checkAndGrow() {
    if (this.length / this.capacity > this.loadFactor) {
      const oldCapacity = this.capacity
      const newCapacity = oldCapacity * 2
      const newBuckets = new Array(newCapacity)

      this.capacity = newCapacity

      this.buckets.forEach((bucket) => {
        if (bucket) {
          let entry = bucket.entry

          while (entry) {
            const key = entry.key
            const value = entry.value
            const hashCode = this.hash(key)
            const newKeyValuePair = new KeyValuePair(key, value)

            if (!newBuckets[hashCode]) {
              const newBucket = new Bucket(newKeyValuePair)
              newBuckets[hashCode] = newBucket
            } else {
              const newArrayBucket = newBuckets[hashCode]
              newArrayBucket.add(newKeyValuePair)
            }
            entry = entry.next
          }
        }
      })
      this.buckets = newBuckets
    }
  }

  set(key, value) {
    const hashCode = this.hash(key);

    // If the bucket is empty, add the new entry
    if (!this.buckets[hashCode]) {
    const newKeyValuePair = new KeyValuePair(key, value)
    const newBucket = new Bucket(newKeyValuePair)
    this.buckets[hashCode] = newBucket
    this.length += 1
    this.checkAndGrow()
    return
   }

    // If there are elements in the bucket
    const bucket = this.buckets[hashCode]
    const entry = bucket.find(key)

    if (entry) {
      entry.value = value
    } else {
      const newKeyValuePair = new KeyValuePair(key, value)
      bucket.add(newKeyValuePair)
      this.length += 1
      this.checkAndGrow()
    }
  }

  get(key) {
    const hashCode = this.hash(key)
    const bucket = this.buckets[hashCode]

    if (bucket) {
      const entry = bucket.find(key)
      return entry ? entry.value : null
    }
    
    return null
  }

  has(key) {
    const hashCode = this.hash(key)
    const bucket = this.buckets[hashCode]

    if (bucket) {
      const entry = bucket.find(key)
      if (entry) {
        return true
      }
    }
    return false
  }

  remove(key) {
    const hashCode = this.hash(key)
    const bucket = this.buckets[hashCode]

    if (!bucket) {
      return false
    }

    const returnValue = bucket.delete(key)

    if (returnValue) {
      this.length -= 1
    }

    return returnValue
  }

  size() {
    return this.length
  }

  clear() {
    this.buckets = new Array(this.capacity)
    this.length = 0
  }

  keys() {
    const keys = []

    this.buckets.forEach((bucket) => {
      if (bucket) {
        let currentEntry = bucket.entry

        while (currentEntry) {
          keys.push(currentEntry.key)
          currentEntry = currentEntry.next
        }
      }
    })
    return keys
  }

  values() {
    const values = []

    this.buckets.forEach((bucket) => {
      if (bucket) {
        let currentEntry = bucket.entry

        while (currentEntry) {
          values.push(currentEntry.value)
          currentEntry = currentEntry.next
        }
      }
    })
    return values
  }

  entries() {
    const entries = []

    this.buckets.forEach((bucket) => {
      if (bucket) {
        let currentEntry = bucket.entry

        while (currentEntry) {
          entries.push([currentEntry.key, currentEntry.value])
          currentEntry = currentEntry.next
        }
      }
    })
    return entries
  }

}

class Bucket {
  constructor(entry = null) {
    this.entry = entry
  }

  lastEntry() {
    if (!this.entry) {
      return null; 
    }

    let lastEntry = this.entry

    while (lastEntry) {
      if (!lastEntry.next) {
        return lastEntry
      }
      lastEntry = lastEntry.next
    }
  }

  add(keyValuePair) {
    if (!this.entry) {
      this.entry = keyValuePair;
    } else {
      const lastEntry = this.lastEntry();
      lastEntry.next = keyValuePair;
    }
  }

  delete(key) {
    if (!this.entry) {
      return false;
    }

    // The entry to be deleted is the first node of the list
    if (this.entry.key === key) {
      this.entry = this.entry.next;
      return true;
    }

    // The entry is located somewhere else in the list
    let current = this.entry;
    while (current.next) {
      if (current.next.key === key) {
        current.next = current.next.next;
        return true;
      }
      current = current.next;
    }

    return false;
  }

  find(key) {
    let currentEntry = this.entry;
    while (currentEntry) {
      if (currentEntry.key === key) {
        return currentEntry;
      }
      currentEntry = currentEntry.next;
    }
    return null;
  }
}

class KeyValuePair {
  constructor(key = null, value = null, next = null) {
    this.key = key
    this.value = value
    this.next = next
  }
}

export { HashMap }