// src/utils/exportCSV.js
export function exportToCSV(data, filename) {
  if (!data || data.length === 0) {
    alert('Нет данных для экспорта');
    return;
  }

  const header = Object.keys(data[0]);
  const csvContent =
    header.join(',') +
    '\n' +
    data
      .map(row =>
        header
          .map(fieldName => {
            const value = row[fieldName];
            // Обработка значений с запятыми и кавычками
            if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
              return `"${value.replace(/"/g, '""')}"`;
            }
            return `"${value}"`;
          })
          .join(',')
      )
      .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}