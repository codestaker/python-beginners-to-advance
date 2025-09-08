# 3. Pandas

Pandas is a fast, powerful, flexible, and easy-to-use open-source data analysis and manipulation tool, built on top of the Python programming language. It's one of the most popular libraries for data science in Python.

## Getting Started

First, you need to install Pandas.

```bash
pip install pandas
```

By convention, Pandas is imported with the alias `pd`.

```python
import pandas as pd
```

## Pandas Data Structures

Pandas introduces two new data structures to Python: Series and DataFrame.

### 1. Series

A Series is a one-dimensional labeled array capable of holding any data type.

```python
# Create a Series from a list
s = pd.Series([1, 3, 5, np.nan, 6, 8])
print(s)
```

### 2. DataFrame

A DataFrame is a two-dimensional labeled data structure with columns of potentially different types. You can think of it like a spreadsheet, a SQL table, or a dictionary of Series objects.

```python
# Create a DataFrame from a dictionary
data = {
    'Name': ['Alice', 'Bob', 'Charlie', 'David'],
    'Age': [25, 30, 35, 40],
    'City': ['New York', 'Los Angeles', 'Chicago', 'Houston']
}
df = pd.DataFrame(data)
print(df)
```

## Working with DataFrames

DataFrames are the primary data structure you will work with in Pandas.

### Reading and Writing Data

Pandas can read and write data from a variety of formats, such as CSV, Excel, and SQL databases.

```python
# Create a sample CSV file
df.to_csv('people.csv', index=False)

# Read data from a CSV file
df_from_csv = pd.read_csv('people.csv')
print(df_from_csv)
```

### Viewing Data

You can view the first few rows of a DataFrame using the `head()` method.

```python
print(df.head(2))
```

You can get a summary of the DataFrame's information using `info()`.

```python
print(df.info())
```

You can get descriptive statistics using `describe()`.

```python
print(df.describe())
```

### Selection

You can select columns, rows, and individual cells from a DataFrame.

```python
# Select a single column
print(df['Name'])

# Select multiple columns
print(df[['Name', 'City']])

# Select rows by index
print(df.iloc[0:2])  # First two rows

# Select rows by condition
print(df[df['Age'] > 30])
```

## Data Cleaning

A significant part of data analysis is cleaning the data. Pandas provides many tools for this.

```python
# Create a DataFrame with missing values
data_with_nan = {
    'A': [1, 2, np.nan, 4],
    'B': [5, np.nan, 7, 8]
}
df_nan = pd.DataFrame(data_with_nan)

# Drop rows with missing values
print(df_nan.dropna())

# Fill missing values
print(df_nan.fillna(value=0))
```

Pandas is an incredibly powerful library for data analysis. This is just a brief introduction, but it covers the fundamental concepts you need to get started.
