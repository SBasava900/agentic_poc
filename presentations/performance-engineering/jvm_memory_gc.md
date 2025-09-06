# JVM Memory Management and Garbage Collection

## 1. JVM Memory Structure

### 1.1 Heap Memory
- **Purpose**: Stores all objects and arrays
- **Structure**:
  - Young Generation
    - Eden Space
    - Survivor Space (S0)
    - Survivor Space (S1)
  - Old Generation (Tenured)

### 1.2 Non-Heap Memory
- **Method Area/Metaspace**
  - Class metadata
  - Method data
  - Constants
- **Stack Memory**
  - Thread-specific
  - Method frames
  - Local variables
  - Partial results
- **Native Memory**
  - Direct ByteBuffers
  - JNI code
  - JVM internal structures

## 2. Memory Allocation Process

### 2.1 Object Allocation
1. New objects allocated in Eden Space
2. When Eden fills, Minor GC triggered
3. Surviving objects move to Survivor Space
4. Objects age through Survivor spaces
5. Long-lived objects promoted to Old Generation

### 2.2 Thread Stack Allocation
- Each thread gets its own stack
- Stack size configurable (-Xss parameter)
- Contains method-specific frames
- Automatic memory management

## 3. Garbage Collection Lifecycle

### 3.1 Object Lifecycle
1. **Creation**
   - Object instantiation
   - Memory allocation in Eden
   - Initial state setup

2. **Usage**
   - Object references maintained
   - Method invocations
   - State modifications

3. **Unreachable**
   - No live references
   - Candidate for collection
   - Memory eligible for reclamation

4. **Collection**
   - GC identifies dead objects
   - Memory reclaimed
   - Memory defragmented (if needed)

### 3.2 Garbage Collection Triggers
- Eden space full
- Old generation full
- Explicit System.gc() call (not recommended)
- JVM determines collection needed

## 4. Garbage Collection Algorithms

### 4.1 Serial GC (-XX:+UseSerialGC)
- **Characteristics**:
  - Single-threaded
  - Stop-the-world collections
  - Simple and efficient for small heaps
- **Best for**:
  - Single processor systems
  - Small applications
  - Limited memory requirements

### 4.2 Parallel GC (-XX:+UseParallelGC)
- **Characteristics**:
  - Multi-threaded collections
  - Stop-the-world, but faster
  - Focus on throughput
- **Best for**:
  - Multi-core systems
  - Batch processing
  - Apps that can handle pauses

### 4.3 CMS (Concurrent Mark Sweep) (-XX:+UseConcMarkSweepGC)
- **Characteristics**:
  - Concurrent marking phase
  - Minimal pause times
  - Higher CPU usage
- **Phases**:
  1. Initial mark (STW)
  2. Concurrent mark
  3. Remark (STW)
  4. Concurrent sweep
- **Best for**:
  - Low-latency applications
  - Real-time systems
  - Interactive applications

### 4.4 G1 (Garbage First) (-XX:+UseG1GC)
- **Characteristics**:
  - Region-based
  - Predictable pause times
  - Concurrent and parallel phases
- **Features**:
  - Incremental collections
  - Region prioritization
  - Automatic sizing
- **Best for**:
  - Large heaps (>4GB)
  - Predictable latency
  - Modern applications

### 4.5 ZGC (Z Garbage Collector) (-XX:+UseZGC)
- **Characteristics**:
  - Scalable low-latency
  - Concurrent processing
  - Sub-millisecond pauses
- **Features**:
  - Colored pointers
  - Load barriers
  - Dynamic sizing
- **Best for**:
  - Ultra-low latency needs
  - Very large heaps
  - Modern hardware

## 5. GC Tuning Parameters

### 5.1 Heap Size
```bash
-Xms<size>  # Initial heap size
-Xmx<size>  # Maximum heap size
```

### 5.2 Generation Sizing
```bash
-XX:NewRatio=n        # Ratio of old/new generation
-XX:NewSize=size      # Young generation initial size
-XX:MaxNewSize=size   # Young generation maximum size
-XX:SurvivorRatio=n   # Eden/Survivor space ratio
```

### 5.3 GC Logging
```bash
-Xlog:gc*             # Enable GC logging
-Xlog:gc:file=gc.log  # Log to file
```

## 6. Common Memory Issues and Solutions

### 6.1 Memory Leaks
- **Symptoms**:
  - Increasing memory usage
  - OutOfMemoryError
  - Degrading performance
- **Common Causes**:
  - Unclosed resources
  - Cache mismanagement
  - Strong references to unused objects
- **Solutions**:
  - Proper resource cleanup
  - WeakReference usage
  - Regular memory profiling

### 6.2 Memory Fragmentation
- **Symptoms**:
  - Poor memory utilization
  - Increased GC frequency
  - Allocation failures
- **Solutions**:
  - Appropriate GC algorithm selection
  - Heap size tuning
  - Object pooling

### 6.3 Excessive GC
- **Symptoms**:
  - High CPU usage
  - Frequent GC pauses
  - Application stuttering
- **Solutions**:
  - Heap size adjustment
  - Generation ratio tuning
  - Object lifecycle optimization

## 7. Monitoring and Analysis

### 7.1 Tools
- JVisualVM
- JMC (Java Mission Control)
- Eclipse MAT
- YourKit
- JProfiler

### 7.2 Key Metrics
- Heap usage
- GC frequency
- GC pause times
- Object allocation rates
- Memory fragmentation
- Thread memory usage

### 7.3 Best Practices
1. Regular monitoring
2. Baseline metrics
3. Trend analysis
4. Performance testing
5. Proactive tuning
