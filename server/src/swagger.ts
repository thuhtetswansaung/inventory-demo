import swaggerUi from "swagger-ui-express";
import { Express } from "express";

const swaggerDocument = {
    openapi: "3.0.0",

    info: {
        title: "Inventory API",
        version: "1.0.0",
        description: "Inventory management API",
    },

    servers: [
        {
            url: "http://localhost:8000/api",
        },
    ],

    paths: {
        // =========================
        // PRODUCTS
        // =========================

        "/products": {
            get: {
                summary: "Get all products",
                description: "Returns all products ordered by creation date.",
                tags: ["Products"],

                responses: {
                    "200": {
                        description: "Products retrieved successfully",

                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ProductListResponse",
                                },

                                example: {
                                    success: true,
                                    data: [
                                        {
                                            id: "a73ee9c9-1bc5-4e27-ae3d-09d03cffa39f",
                                            productName: "Phone",
                                            category: "OFFICE_SUPPLY",
                                            createdAt:
                                                "2026-08-18T09:25:02.367Z",
                                            updatedAt:
                                                "2026-08-18T09:25:02.367Z",
                                        },
                                        {
                                            id: "bba43b2e-d269-489e-b308-60f6ff8aa7fe",
                                            productName: "Laptop",
                                            category: "OFFICE_SUPPLY",
                                            createdAt:
                                                "2026-08-18T09:23:27.903Z",
                                            updatedAt:
                                                "2026-08-18T09:23:27.903Z",
                                        },
                                    ],
                                },
                            },
                        },
                    },
                },
            },

            post: {
                summary: "Create a product",
                tags: ["Products"],

                requestBody: {
                    required: true,

                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/CreateProductRequest",
                            },
                        },
                    },
                },

                responses: {
                    "201": {
                        description: "Product created successfully",

                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ProductResponse",
                                },
                            },
                        },
                    },

                    "409": {
                        description: "Product already exists",

                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ErrorResponse",
                                },

                                example: {
                                    success: false,
                                    message: "Product already exists",
                                },
                            },
                        },
                    },
                },
            },
        },

        // =========================
        // STOCK
        // =========================

        "/stock": {
            get: {
                summary: "Get all stock products",
                description:
                    "Returns all stock products with their related product information.",
                tags: ["Stock Products"],

                responses: {
                    "200": {
                        description:
                            "Stock products retrieved successfully",

                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/StockProductListResponse",
                                },

                                example: {
                                    success: true,
                                    data: [
                                        {
                                            id: "7a803e01-a156-4e84-9dc2-69d52cf2fbdd",
                                            productId:
                                                "bba43b2e-d269-489e-b308-60f6ff8aa7fe",
                                            SKU: "MBA-M3-009",
                                            price: 200,
                                            quantity: 3,
                                            createdAt:
                                                "2026-08-18T09:43:38.772Z",
                                            updatedAt:
                                                "2026-08-18T09:43:38.772Z",
                                            product: {
                                                id: "bba43b2e-d269-489e-b308-60f6ff8aa7fe",
                                                productName: "Laptop",
                                                category: "OFFICE_SUPPLY",
                                                createdAt:
                                                    "2026-08-18T09:23:27.903Z",
                                                updatedAt:
                                                    "2026-08-18T09:23:27.903Z",
                                            },
                                        },
                                    ],
                                },
                            },
                        },
                    },
                },
            },

            post: {
                summary: "Create a stock product",
                tags: ["Stock Products"],

                requestBody: {
                    required: true,

                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/CreateStockProductRequest",
                            },
                        },
                    },
                },

                responses: {
                    "201": {
                        description:
                            "Stock product created successfully",

                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/StockProductResponse",
                                },
                            },
                        },
                    },

                    "404": {
                        description: "Product not found",

                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ErrorResponse",
                                },

                                example: {
                                    success: false,
                                    message: "Product not found",
                                },
                            },
                        },
                    },

                    "409": {
                        description: "SKU already exists",

                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ErrorResponse",
                                },

                                example: {
                                    success: false,
                                    message: "SKU already exists",
                                },
                            },
                        },
                    },
                },
            },
        },

        // =========================
        // LOW STOCK
        // =========================

        "/stock/low-stock": {
            get: {
                summary: "Get low stock products",
                description:
                    "Returns stock products with quantity less than 5, including related product information.",
                tags: ["Stock Products"],

                responses: {
                    "200": {
                        description:
                            "Low stock products retrieved successfully",

                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/LowStockResponse",
                                },

                                example: {
                                    success: true,
                                    data: [
                                        {
                                            id: "891c00b3-5305-4887-a769-e5a1a61f7a55",
                                            productId:
                                                "59033b62-5b17-4953-85c7-b01f56e4c422",
                                            SKU: "MBA-M3-002",
                                            price: 100,
                                            quantity: 2,
                                            createdAt:
                                                "2026-08-18T08:52:55.949Z",
                                            updatedAt:
                                                "2026-08-18T08:52:55.949Z",
                                            product: {
                                                id: "59033b62-5b17-4953-85c7-b01f56e4c422",
                                                productName: "chair",
                                                category: "IT",
                                                createdAt:
                                                    "2026-08-18T08:52:36.102Z",
                                                updatedAt:
                                                    "2026-08-18T08:52:36.102Z",
                                            },
                                        },
                                    ],
                                },
                            },
                        },
                    },
                },
            },
        },
    },

    // =========================
    // COMPONENTS
    // =========================

    components: {
        schemas: {
            // =========================
            // PRODUCT SCHEMAS
            // =========================

            CreateProductRequest: {
                type: "object",

                required: [
                    "productName",
                    "category",
                ],

                properties: {
                    productName: {
                        type: "string",
                        example: "Table",
                    },

                    category: {
                        type: "string",
                        enum: [
                            "IT",
                            "OFFICE_SUPPLY",
                            "FURNITURE",
                        ],
                        example: "IT",
                    },
                },
            },

            Product: {
                type: "object",

                properties: {
                    id: {
                        type: "string",
                        format: "uuid",
                        example:
                            "59033b62-5b17-4953-85c7-b01f56e4c422",
                    },

                    productName: {
                        type: "string",
                        example: "chair",
                    },

                    category: {
                        type: "string",

                        enum: [
                            "IT",
                            "OFFICE_SUPPLY",
                            "FURNITURE",
                        ],

                        example: "IT",
                    },

                    createdAt: {
                        type: "string",
                        format: "date-time",
                        example:
                            "2026-08-18T08:52:36.102Z",
                    },

                    updatedAt: {
                        type: "string",
                        format: "date-time",
                        example:
                            "2026-08-18T08:52:36.102Z",
                    },
                },
            },

            ProductResponse: {
                type: "object",

                properties: {
                    success: {
                        type: "boolean",
                        example: true,
                    },

                    data: {
                        $ref: "#/components/schemas/Product",
                    },
                },
            },

            ProductListResponse: {
                type: "object",

                properties: {
                    success: {
                        type: "boolean",
                        example: true,
                    },

                    data: {
                        type: "array",

                        items: {
                            $ref: "#/components/schemas/Product",
                        },
                    },
                },
            },

            // =========================
            // STOCK SCHEMAS
            // =========================

            CreateStockProductRequest: {
                type: "object",

                required: [
                    "productId",
                    "SKU",
                    "price",
                    "quantity",
                ],

                properties: {
                    productId: {
                        type: "string",
                        format: "uuid",
                        example:
                            "b0f7e770-168f-4af7-be33-835627df8656",
                    },

                    SKU: {
                        type: "string",
                        example: "MBA-M3-001",
                    },

                    price: {
                        type: "number",
                        example: 100,
                    },

                    quantity: {
                        type: "integer",
                        example: 200,
                    },
                },
            },

            StockProduct: {
                type: "object",

                properties: {
                    id: {
                        type: "string",
                        format: "uuid",
                        example:
                            "0405d5de-f821-4380-90a0-a957da83ab83",
                    },

                    productId: {
                        type: "string",
                        format: "uuid",
                        example:
                            "b0f7e770-168f-4af7-be33-835627df8656",
                    },

                    SKU: {
                        type: "string",
                        example: "MBA-M3-001",
                    },

                    price: {
                        type: "number",
                        example: 100,
                    },

                    quantity: {
                        type: "integer",
                        example: 200,
                    },

                    createdAt: {
                        type: "string",
                        format: "date-time",
                        example:
                            "2026-08-18T08:49:15.734Z",
                    },

                    updatedAt: {
                        type: "string",
                        format: "date-time",
                        example:
                            "2026-08-18T08:49:15.734Z",
                    },
                },
            },

            StockProductWithProduct: {
                allOf: [
                    {
                        $ref: "#/components/schemas/StockProduct",
                    },
                    {
                        type: "object",

                        properties: {
                            product: {
                                $ref: "#/components/schemas/Product",
                            },
                        },
                    },
                ],
            },

            StockProductResponse: {
                type: "object",

                properties: {
                    success: {
                        type: "boolean",
                        example: true,
                    },

                    data: {
                        $ref: "#/components/schemas/StockProduct",
                    },
                },
            },

            StockProductListResponse: {
                type: "object",

                properties: {
                    success: {
                        type: "boolean",
                        example: true,
                    },

                    data: {
                        type: "array",

                        items: {
                            $ref: "#/components/schemas/StockProductWithProduct",
                        },
                    },
                },
            },

            LowStockResponse: {
                type: "object",

                properties: {
                    success: {
                        type: "boolean",
                        example: true,
                    },

                    data: {
                        type: "array",

                        items: {
                            $ref: "#/components/schemas/StockProductWithProduct",
                        },
                    },
                },
            },

            // =========================
            // ERROR
            // =========================

            ErrorResponse: {
                type: "object",

                properties: {
                    success: {
                        type: "boolean",
                        example: false,
                    },

                    message: {
                        type: "string",
                        example: "Product already exists",
                    },
                },
            },
        },
    },
};

export const setupSwagger = (app: Express) => {
    app.use(
        "/api-docs",
        swaggerUi.serve,
        swaggerUi.setup(swaggerDocument)
    );
};