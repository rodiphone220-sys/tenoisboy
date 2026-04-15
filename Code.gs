/**
 * Google Apps Script - Backend para Liquid Ledger
 * Copia este código en tu archivo Code.gs en el editor de Apps Script.
 */

const SHEET_ID = "TU_ID_DE_GOOGLE_SHEETS_AQUÍ";

function doGet(e) {
  const action = e.parameter.action;
  
  try {
    if (action === 'getVentasData') {
      return createSuccessResponse(getVentasData());
    }
    return createErrorResponse('Acción no válida');
  } catch (error) {
    return createErrorResponse(error.toString());
  }
}

/**
 * Obtiene los datos de la pestaña VENTAS
 */
function getVentasData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const hojaVentas = ss.getSheetByName("VENTAS");
  
  if (!hojaVentas) {
    throw new Error("No se encontró la hoja 'VENTAS'");
  }

  const lastRow = hojaVentas.getLastRow();
  if (lastRow < 3) return [];

  // Obtenemos el rango desde la fila 3
  // Columnas: B (Articulo), C (Venta), D (Compra), E (Utilidad), H (Abonado Amex), I (Entregado)
  const data = hojaVentas.getRange(3, 2, lastRow - 2, 8).getValues(); 

  const celdasDinamicas = data.map(fila => {
    return {
      articulo: fila[0],       // Columna B
      precioVenta: fila[1],    // Columna C
      precioCompra: fila[2],   // Columna D
      utilidad: fila[3],       // Columna E
      abonadoAmex: fila[6],    // Columna H
      entregado: fila[7]       // Columna I
    };
  });

  return celdasDinamicas;
}

function createSuccessResponse(data) {
  return ContentService.createTextOutput(JSON.stringify({
    success: true,
    data: data
  })).setMimeType(ContentService.MimeType.JSON);
}

function createErrorResponse(message) {
  return ContentService.createTextOutput(JSON.stringify({
    success: false,
    error: message
  })).setMimeType(ContentService.MimeType.JSON);
}
