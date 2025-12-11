# Market Insights ML - Product Analysis Dashboard

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

**A comprehensive machine learning dashboard for analyzing supermarket product sales data**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [API Reference](#-api-reference) • [Documentation](#-documentation)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Reference](#-api-reference)
- [Project Structure](#-project-structure)
- [Machine Learning Algorithms](#-machine-learning-algorithms)
- [Data Format](#-data-format)
- [Development](#-development)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**Market Insights ML** is a full-stack web application that provides interactive data visualization and machine learning analysis for product sales data. The project demonstrates custom implementations of core ML algorithms including **K-means clustering** and **regression models**, all built **from scratch** without using libraries like scikit-learn or TensorFlow.

### Key Highlights

- 🎯 **From Scratch ML**: K-means clustering and regression algorithms implemented manually
- 📊 **Interactive Visualizations**: Real-time charts and dashboards using Recharts
- 🎨 **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- 🔧 **Robust Preprocessing**: Missing value imputation, outlier detection, and normalization
- 💡 **Business Insights**: Automated cluster analysis with actionable recommendations
- ⚡ **High Performance**: Efficient caching and optimized algorithms

---

## ✨ Features

### Machine Learning Capabilities

#### K-means Clustering
- **K-means++ Initialization**: Smart centroid selection for better convergence
- **Elbow Method**: Automatic optimal k selection (k=2 to 8)
- **WCSS Calculation**: Within-Cluster Sum of Squares for cluster quality assessment
- **Automatic Cluster Naming**: Intelligent naming based on product characteristics
- **Business Insights**: Automated recommendations per cluster
- **Visualization**: Interactive scatter plots with centroid visualization

#### Regression Analysis
- **Linear Regression**: Gradient descent optimization with feature normalization
- **Polynomial Regression**: Degree 2 with interaction terms
- **Train-Test Split**: 70/30 split with proper shuffling
- **Comprehensive Metrics**: MSE, MAE, R² for model evaluation
- **Model Comparison**: Side-by-side comparison of linear vs polynomial models
- **Residual Analysis**: Residual plots for overfitting detection

#### Data Preprocessing
- **Missing Value Imputation**: Median-based imputation for numeric fields
- **Outlier Detection**: IQR (Interquartile Range) method
- **Winsorization**: Capping outliers at statistical bounds
- **Normalization**: Min-Max scaling for clustering, Z-score for regression
- **Data Quality Metrics**: Comprehensive preprocessing statistics

### Dashboard Features

- 📈 **Data Overview**: Dataset statistics, preprocessing summary, category distribution
- 🔍 **Clustering Analysis**: Elbow curve visualization, scatter plots, cluster statistics
- 📉 **Regression Analysis**: Model comparison, actual vs predicted charts, residual plots
- 🎯 **Business Insights**: Automated recommendations for each product cluster
- 🔄 **Real-time Updates**: React Query for efficient data fetching and caching

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality, accessible component library
- **Recharts** - Composable charting library
- **TanStack React Query** - Powerful data synchronization
- **Wouter** - Lightweight routing solution

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Minimal web framework
- **TypeScript** - Type-safe server code
- **Custom ML Algorithms** - No external ML libraries (educational implementation)

### Development Tools
- **ESBuild** - Fast JavaScript bundler
- **Drizzle ORM** - TypeScript ORM (optional database support)
- **PostCSS** - CSS processing

---

## 🚀 Installation

### Prerequisites

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher (comes with Node.js)
- **Git** (for cloning)

### Step-by-Step Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Market-Insights-ML.git
   cd Market-Insights-ML
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add your data file**
   - Place your CSV file in `attached_assets/product_sales.csv`
   - Ensure it has the required columns (see [Data Format](#-data-format) section)
   - The file should be UTF-8 encoded

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5000`
   - The dashboard will automatically load and analyze your data

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

---

## 📖 Usage

### Running the Application

```bash
# Development mode with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run check
```

### Dashboard Navigation

The dashboard consists of three main sections accessible via navigation tabs:

#### 1. Overview Tab
- **Dataset Statistics**: Total products, categories, data quality metrics
- **Preprocessing Summary**: Missing values, outliers, imputation statistics
- **Category Distribution**: Visual breakdown of products by category

#### 2. Clustering Tab
- **Elbow Method Visualization**: Interactive chart showing optimal k selection
- **Cluster Scatter Plot**: 2D visualization of clusters with centroids
- **Cluster Statistics Table**: Detailed metrics for each cluster
- **Business Insights Cards**: Actionable recommendations per cluster

#### 3. Regression Tab
- **Model Comparison Table**: Side-by-side metrics for linear and polynomial models
- **Actual vs Predicted Chart**: Scatter plot showing prediction accuracy
- **Residual Plot**: Error distribution analysis
- **Model Selection Conclusion**: Best model recommendation with interpretation

### Re-running Analysis

Click the **"Re-run Analysis"** button in the footer to:
- Clear the analysis cache
- Regenerate all ML results
- Update all visualizations

---

## 📡 API Reference

### Base URL

All API endpoints are prefixed with `/api`

### Endpoints

| Method | Endpoint | Description | Response |
|--------|----------|-------------|----------|
| `GET` | `/api/analysis` | Get complete analysis (preprocessing, clustering, regression) | Complete analysis object |
| `GET` | `/api/preprocessing` | Run data preprocessing only | Preprocessing result |
| `GET` | `/api/clustering` | Run K-means clustering analysis | Clustering result |
| `GET` | `/api/regression` | Run regression analysis | Regression result |
| `GET` | `/api/categories` | Get category distribution | Category array |
| `GET` | `/api/data/raw` | Get raw data information | Data summary |
| `POST` | `/api/analysis/reset` | Clear cache and reset analysis | Success message |

### Response Format

#### `/api/analysis` Response

```json
{
  "preprocessing": {
    "cleanedData": [...],
    "originalCount": 1000,
    "missingValues": {
      "price": 5,
      "cost": 3,
      "units_sold": 0
    },
    "outliers": {
      "price": [101, 205, 312],
      "units_sold": [450, 523]
    },
    "normalizationStats": {
      "price": { "min": 10.5, "max": 99.9, "mean": 45.2, "std": 20.1 }
    },
    "removedCount": 2,
    "imputedCount": 8
  },
  "categories": [
    { "name": "Electronics", "count": 250 },
    { "name": "Food", "count": 180 }
  ],
  "clustering": {
    "elbowData": [
      { "k": 2, "wcss": 1234.567 },
      { "k": 3, "wcss": 987.654 }
    ],
    "optimalK": 4,
    "iterations": 15,
    "wcss": 856.432,
    "clusterStats": [...],
    "scatterData": [...],
    "centroids": [...]
  },
  "regression": {
    "linear": {
      "model": "Linear Regression",
      "coefficients": [0.45, -0.23, 0.67],
      "intercept": 12.34,
      "mse": 123.45,
      "mae": 8.90,
      "r2": 0.856
    },
    "polynomial": {
      "model": "Polynomial Regression (Degree 2)",
      "coefficients": [...],
      "intercept": 10.12,
      "mse": 98.76,
      "mae": 7.65,
      "r2": 0.912
    },
    "bestModel": "Polynomial Regression (Degree 2)"
  }
}
```

### Error Handling

All endpoints return standard HTTP status codes:
- `200` - Success
- `500` - Server error (check console logs)

Error response format:
```json
{
  "error": "Error message description"
}
```

---

## 📁 Project Structure

```
Market-Insights-ML/
├── client/                    # React frontend application
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── ui/           # shadcn/ui base components
│   │   │   ├── examples/     # Example component variants
│   │   │   └── *.tsx         # Custom components
│   │   ├── pages/            # Page components
│   │   │   ├── Dashboard.tsx # Main dashboard page
│   │   │   └── not-found.tsx # 404 page
│   │   ├── lib/              # Utilities and helpers
│   │   │   ├── ml.ts         # Client-side ML utilities
│   │   │   ├── queryClient.ts # React Query setup
│   │   │   └── utils.ts      # General utilities
│   │   ├── hooks/            # Custom React hooks
│   │   ├── App.tsx           # Root component
│   │   ├── main.tsx          # Application entry point
│   │   └── index.css         # Global styles
│   ├── index.html            # HTML template
│   └── public/               # Static assets
├── server/                    # Express backend
│   ├── ml/                    # ML algorithm implementations
│   │   ├── kmeans.ts         # K-means clustering algorithm
│   │   ├── regression.ts     # Regression models
│   │   └── preprocessing.ts  # Data preprocessing
│   ├── routes.ts             # API route handlers
│   ├── index.ts              # Server entry point
│   ├── static.ts             # Static file serving
│   ├── storage.ts            # Storage utilities
│   └── vite.ts               # Vite dev server setup
├── shared/                    # Shared code
│   └── schema.ts             # Shared TypeScript types
├── script/                    # Build scripts
│   └── build.ts              # Production build script
├── attached_assets/           # Data files
│   ├── product_sales.csv     # Main dataset (required)
│   └── *.pdf                 # Documentation files
├── .gitignore                # Git ignore rules
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── drizzle.config.ts         # Drizzle ORM configuration
└── README.md                 # This file
```

---

## 🧠 Machine Learning Algorithms

### K-means Clustering

**Implementation**: `server/ml/kmeans.ts`

#### Algorithm Details

1. **Initialization (K-means++)**
   - First centroid selected randomly
   - Subsequent centroids chosen with probability proportional to distance² from nearest existing centroid
   - Reduces likelihood of poor local minima

2. **Clustering Process**
   - Assign each point to nearest centroid (Euclidean distance)
   - Update centroids to mean of assigned points
   - Repeat until convergence (centroid shift < tolerance) or max iterations

3. **Elbow Method**
   - Runs K-means for k = 2 to 8
   - Calculates WCSS for each k
   - Finds optimal k using rate of change in WCSS

4. **Cluster Analysis**
   - Calculates statistics per cluster (avg price, units, profit, etc.)
   - Generates descriptive cluster names
   - Provides business insights and recommendations

#### Parameters

- `k`: Number of clusters (auto-selected via elbow method)
- `maxIterations`: Maximum iterations (default: 100)
- `tolerance`: Convergence threshold (default: 1e-6)

### Regression Analysis

**Implementation**: `server/ml/regression.ts`

#### Linear Regression

1. **Feature Normalization**
   - Z-score normalization: (x - mean) / std
   - Improves gradient descent convergence

2. **Gradient Descent**
   - Initialize weights to zero
   - Update weights: `w = w - learning_rate * gradient`
   - Learning rate: 0.01
   - Iterations: 2000

3. **Prediction**
   - `y = intercept + Σ(coefficient_i * feature_i)`
   - Features normalized using training set statistics

#### Polynomial Regression

1. **Feature Engineering**
   - Original features: [price, cost, units_sold, promotion_frequency, shelf_level]
   - Squared terms: [price², cost², ...]
   - Interaction terms: [price*cost, price*units_sold, ...]
   - Total features: 5 + 5 + 10 = 20

2. **Training**
   - Same gradient descent as linear regression
   - Learning rate: 0.001 (lower due to more features)
   - Iterations: 3000

3. **Model Selection**
   - Best model selected based on R² score
   - Higher R² indicates better fit

#### Metrics

- **MSE (Mean Squared Error)**: Average squared prediction error
- **MAE (Mean Absolute Error)**: Average absolute prediction error
- **R² (Coefficient of Determination)**: Proportion of variance explained (0-1, higher is better)

### Data Preprocessing

**Implementation**: `server/ml/preprocessing.ts`

#### Steps

1. **CSV Parsing**
   - Reads CSV file from `attached_assets/product_sales.csv`
   - Handles quoted fields and empty values

2. **Missing Value Handling**
   - Counts missing values per field
   - Imputes numeric fields with median
   - Generates default names for missing product names

3. **Outlier Detection**
   - Uses IQR method: Q1 - 1.5*IQR to Q3 + 1.5*IQR
   - Winsorization: Caps outliers at bounds instead of removing

4. **Data Cleaning**
   - Removes rows with missing category (critical field)
   - Tracks removal statistics

5. **Normalization**
   - Min-Max scaling for clustering: (x - min) / (max - min)
   - Z-score normalization for regression: (x - mean) / std

---

## 📊 Data Format

### Required CSV Structure

The CSV file must be located at `attached_assets/product_sales.csv` and contain the following columns:

| Column Name | Type | Description | Required |
|------------|------|-------------|----------|
| `product_id` | Integer | Unique product identifier | Yes |
| `product_name` | String | Product name | Yes (auto-generated if missing) |
| `category` | String | Product category | Yes |
| `price` | Float | Product price | Yes |
| `cost` | Float | Product cost | Yes |
| `units_sold` | Integer | Number of units sold | Yes |
| `promotion_frequency` | Integer | Frequency of promotions | Yes |
| `shelf_level` | Integer | Shelf level (1-3) | Yes |
| `profit` | Float | Calculated profit | Yes |

### Example CSV

```csv
product_id,product_name,category,price,cost,units_sold,promotion_frequency,shelf_level,profit
1,Widget A,Electronics,29.99,15.00,150,2,2,14.99
2,Gadget B,Electronics,49.99,25.00,200,1,1,24.99
3,Snack C,Food,4.99,2.00,500,3,3,2.99
```

### Data Quality Requirements

- Minimum 100 rows recommended for meaningful clustering
- At least 2 categories required
- Numeric fields should be positive (except profit can be negative)
- No duplicate product_ids

---

## 💻 Development

### Development Workflow

1. **Make changes** to source files
2. **Type checking**: `npm run check`
3. **Test locally**: `npm run dev`
4. **Build**: `npm run build`

### Code Style

- TypeScript strict mode enabled
- ESLint configuration (if added)
- Prettier formatting (recommended)

### Adding New Features

1. **New ML Algorithm**
   - Add implementation in `server/ml/`
   - Export functions and types
   - Add route in `server/routes.ts`
   - Create UI component in `client/src/components/`

2. **New Dashboard Section**
   - Create component in `client/src/components/`
   - Add route/tab in `client/src/pages/Dashboard.tsx`
   - Update navigation if needed

### Debugging

- Server logs: Check console output
- Client logs: Browser DevTools console
- API testing: Use browser DevTools Network tab or Postman

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes**
4. **Test thoroughly**
5. **Commit your changes**: `git commit -m 'Add amazing feature'`
6. **Push to the branch**: `git push origin feature/amazing-feature`
7. **Open a Pull Request**

### Contribution Guidelines

- Follow existing code style
- Add TypeScript types for all new code
- Update documentation for new features
- Write clear commit messages
- Test your changes before submitting

---

## 🛠️ Development Process

### Initial Development

This application was initially generated using **Replit Agent**, an AI-powered development assistant that helped create the foundational structure, implement the machine learning algorithms from scratch, and set up the full-stack architecture.

### Code Review & Quality Assurance

After the initial generation, comprehensive code reviews were conducted to ensure:

- **Functionality**: All ML algorithms (K-means clustering and regression models) were thoroughly tested and verified to work correctly
- **Code Quality**: TypeScript types were validated, error handling was reviewed, and code structure was optimized
- **Performance**: Algorithm efficiency was analyzed, caching mechanisms were verified, and optimization opportunities were identified
- **Best Practices**: Code followed TypeScript best practices, React patterns, and Express.js conventions
- **Documentation**: Code comments, type definitions, and API documentation were reviewed for completeness

The review process involved:
- Manual testing of all API endpoints
- Verification of ML algorithm correctness against expected outputs
- UI/UX testing across different screen sizes
- Performance profiling and optimization
- Security review of data handling and API endpoints

---

## 📝 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

---

## 📧 Contact

For questions, issues, or contributions, please open an issue on GitHub.

---

<div align="center">

**Built with ❤️ using TypeScript, React, and Node.js**

⭐ Star this repo if you find it helpful!

</div>
