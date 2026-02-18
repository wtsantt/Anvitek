import pandas as pd
import os

# 读取Excel文件
file_path = 'Anvitek报价单.xlsx'
print(f"正在分析文件: {file_path}")
print("=" * 50)

# 读取所有工作表
all_sheets = pd.read_excel(file_path, sheet_name=None)
print(f"文件包含 {len(all_sheets)} 个工作表:")
for i, sheet_name in enumerate(all_sheets.keys(), 1):
    print(f"{i}. {sheet_name}")
print("=" * 50)

# 分析每个工作表
for sheet_name, df in all_sheets.items():
    print(f"\n工作表: {sheet_name}")
    print("-" * 30)
    
    # 基本信息
    print(f"行数: {df.shape[0]}")
    print(f"列数: {df.shape[1]}")
    print("\n列名:")
    for col in df.columns:
        print(f"  - {col}")
    
    # 数据类型
    print("\n数据类型:")
    print(df.dtypes)
    
    # 前5行数据预览
    print("\n前5行数据预览:")
    print(df.head())
    
    # 基本统计信息（针对数值列）
    numeric_cols = df.select_dtypes(include=['number']).columns
    if len(numeric_cols) > 0:
        print("\n数值列统计信息:")
        print(df[numeric_cols].describe())
    
    # 检查缺失值
    print("\n缺失值情况:")
    missing_values = df.isnull().sum()
    if missing_values.sum() > 0:
        print(missing_values[missing_values > 0])
    else:
        print("无缺失值")
    
    # 检查唯一值（针对非数值列）
    non_numeric_cols = df.select_dtypes(exclude=['number']).columns
    if len(non_numeric_cols) > 0:
        print("\n非数值列唯一值数量:")
        for col in non_numeric_cols:
            unique_count = df[col].nunique()
            print(f"  {col}: {unique_count} 个唯一值")
    
    print("-" * 30)

print("\n分析完成！")
