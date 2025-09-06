# Code Examples for Performance Engineering

## 1. Memory Leak Example (Java)
```java
class MemoryLeakExample {
    private static List<byte[]> list = new ArrayList<>();
    
    public void addData() {
        // Memory leak: continuously adding data without removal
        byte[] data = new byte[1024 * 1024]; // 1MB
        list.add(data);
    }
    
    // Solution
    public void addDataWithCleanup() {
        byte[] data = new byte[1024 * 1024];
        list.add(data);
        if (list.size() > 100) {
            list.clear(); // Or remove older entries
        }
    }
}
```

## 2. Object Pool Pattern
```java
public class ObjectPool<T> {
    private List<T> pool;
    private Supplier<T> creator;
    
    public ObjectPool(Supplier<T> creator, int size) {
        this.creator = creator;
        pool = new ArrayList<>(size);
        for (int i = 0; i < size; i++) {
            pool.add(creator.get());
        }
    }
    
    public synchronized T acquire() {
        if (pool.isEmpty()) {
            return creator.get();
        }
        return pool.remove(pool.size() - 1);
    }
    
    public synchronized void release(T object) {
        pool.add(object);
    }
}
```

## 3. Caching Implementation
```java
public class CacheManager<K, V> {
    private final Map<K, CacheEntry<V>> cache;
    private final long timeToLiveMs;
    
    public CacheManager(long timeToLiveSeconds) {
        this.cache = new ConcurrentHashMap<>();
        this.timeToLiveMs = timeToLiveSeconds * 1000;
    }
    
    public void put(K key, V value) {
        cache.put(key, new CacheEntry<>(value));
    }
    
    public V get(K key) {
        CacheEntry<V> entry = cache.get(key);
        if (entry != null && !entry.isExpired(timeToLiveMs)) {
            return entry.getValue();
        }
        cache.remove(key);
        return null;
    }
    
    private static class CacheEntry<V> {
        private final V value;
        private final long createTime;
        
        CacheEntry(V value) {
            this.value = value;
            this.createTime = System.currentTimeMillis();
        }
        
        boolean isExpired(long timeToLiveMs) {
            return System.currentTimeMillis() - createTime > timeToLiveMs;
        }
        
        V getValue() {
            return value;
        }
    }
}
```

## 4. Performance Monitoring Example
```java
public class PerformanceMonitor {
    private static final Map<String, Metrics> methodMetrics = new ConcurrentHashMap<>();
    
    public static void startMonitoring(String methodName) {
        methodMetrics.computeIfAbsent(methodName, k -> new Metrics())
                    .startExecution();
    }
    
    public static void endMonitoring(String methodName) {
        Metrics metrics = methodMetrics.get(methodName);
        if (metrics != null) {
            metrics.endExecution();
        }
    }
    
    public static void printMetrics() {
        methodMetrics.forEach((method, metrics) -> {
            System.out.printf("Method: %s%n", method);
            System.out.printf("Average execution time: %.2f ms%n", 
                            metrics.getAverageExecutionTime());
            System.out.printf("Total executions: %d%n%n", 
                            metrics.getTotalExecutions());
        });
    }
    
    private static class Metrics {
        private long totalTime;
        private long totalExecutions;
        private long startTime;
        
        void startExecution() {
            startTime = System.nanoTime();
        }
        
        void endExecution() {
            totalTime += System.nanoTime() - startTime;
            totalExecutions++;
        }
        
        double getAverageExecutionTime() {
            return totalExecutions > 0 ? 
                   (totalTime / totalExecutions) / 1_000_000.0 : 0;
        }
        
        long getTotalExecutions() {
            return totalExecutions;
        }
    }
}
```

## 5. Memory-Efficient Data Structure
```java
public class MemoryEfficientList<T> {
    private Object[] elements;
    private int size;
    private static final int DEFAULT_CAPACITY = 10;
    
    public MemoryEfficientList() {
        elements = new Object[DEFAULT_CAPACITY];
    }
    
    public void add(T element) {
        ensureCapacity();
        elements[size++] = element;
    }
    
    @SuppressWarnings("unchecked")
    public T get(int index) {
        if (index >= size) throw new IndexOutOfBoundsException();
        return (T) elements[index];
    }
    
    private void ensureCapacity() {
        if (size == elements.length) {
            int newCapacity = elements.length + (elements.length >> 1);
            elements = Arrays.copyOf(elements, newCapacity);
        }
    }
    
    public void trimToSize() {
        if (size < elements.length) {
            elements = Arrays.copyOf(elements, size);
        }
    }
}
```
