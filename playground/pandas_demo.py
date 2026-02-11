import pandas as pd

# Create a simple DataFrame
data = {
    "Name": ["Alice", "Bob", "Charlie"],
    "Age": [25, 30, 35],
    "City": ["New York", "London", "Tokyo"]
}

df = pd.DataFrame(data)

print("=== DataFrame ===")
print(df)
print("\n=== Summary Stats ===")
print(df.describe())
print("\n=== Filter: Age > 25 ===")
print(df[df["Age"] > 25])
