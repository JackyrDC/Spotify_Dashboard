import pandas as pd
import numpy as np

dataset = pd.read_csv('dataset.csv')

# Eliminar filas con valores faltantes
dataset_clean = dataset.dropna()
# Eliminar filas duplicadas
dataset_clean = dataset_clean.drop_duplicates()
# Guardar el dataset limpio en un nuevo archivo CSV
dataset_clean.to_csv('dataset_clean.csv', index=False)
