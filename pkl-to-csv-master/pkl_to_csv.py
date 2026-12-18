import sys
import pandas as pd
import pickle as pkl
def convert_to_csv(input_file):
  with open(input_file, "rb") as f:
    object = pkl.load(f) 
    df = pd.DataFrame(object)
    df.to_csv(rf'{input_file}.csv')


data=['../eth_account/databases/data3.pkl',
      '../eth_account/databases/data4.pkl',
      '../eth_account/databases/data5.pkl',
      '../eth_account/databases/data6.pkl',
      '../eth_account/databases/data7.pkl',
      '../eth_account/databases/data8.pkl',
      '../eth_account/databases/data9.pkl',
      '../eth_account/databases/dataa.pkl',
      '../eth_account/databases/datab.pkl',
      '../eth_account/databases/datac.pkl',
      '../eth_account/databases/datad.pkl',
      '../eth_account/databases/datae.pkl',
      '../eth_account/databases/dataf.pkl']
# 使用 for 循环遍历 data 列表
for file_path in data:
    # 执行你需要的操作，例如打印文件路径
    convert_to_csv(file_path)