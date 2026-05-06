import pandas as pd

dataset = pd.read_csv('dataset_clean.csv')
print(dataset.columns.to_list())
print(f'Filas: {len(dataset)}, Géneros únicos: {dataset["track_genre"].nunique()}, Artistas únicos: {dataset["artists"].nunique()}')