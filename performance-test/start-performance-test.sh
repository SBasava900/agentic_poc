#!/bin/bash

# Create necessary directories
mkdir -p results
mkdir -p jmeter/logs

# Start the containers
echo "Starting Docker containers..."
docker-compose up -d

# Wait for services to be ready
echo "Waiting for services to be ready..."
sleep 10

# Print connection information
echo "============================================"
echo "Performance Test Environment is ready!"
echo "============================================"
echo "JMeter JMX Connection: localhost:9999"
echo "Grafana Dashboard: http://localhost:3000"
echo "InfluxDB: http://localhost:8086"
echo "============================================"
echo "Credentials for Grafana:"
echo "Username: admin"
echo "Password: admin"
echo "============================================"
echo "To connect with VisualVM:"
echo "1. Open VisualVM"
echo "2. Add JMX Connection"
echo "3. Host: localhost"
echo "4. Port: 9999"
echo "============================================"

# Monitor logs
docker-compose logs -f
