#!/bin/bash
mkdir -p results
docker-compose exec jmeter bash -c "jmeter -n -t /test/amazon_test_plan.jmx -l /test/results/results.jtl -e -o /test/results/dashboard"
