package com.amazon.utils;

public class TestConfig {
    public static final String BASE_URL = "https://www.amazon.com";
    public static final int TIMEOUT = 30;
    public static final boolean HEADLESS = false;

    // Browser Configuration
    public static final int VIEWPORT_WIDTH = 1920;
    public static final int VIEWPORT_HEIGHT = 1080;

    // Test Data
    public static class SearchData {
        public static final String[] KEYWORDS = {"laptop", "mobile", "headphones"};
    }

    public static class Filters {
        public static final String BRAND = "Apple";
        public static final String DEPARTMENT = "Electronics";
        public static final String PRICE_RANGE = "Under $25";
        public static final String RATING = "4 Stars & Up";
        public static final String SORT = "price-asc";
    }
}
