import csv
from io import BytesIO, StringIO

from django.http import HttpResponse
from openpyxl import Workbook
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

from .calculations import DISCLAIMER


def export_csv(summary):
    buffer = StringIO()
    writer = csv.writer(buffer)
    writer.writerow(["IQ\'s Invest Portfolio Report"])
    writer.writerow(['Disclaimer', DISCLAIMER])
    writer.writerow([])
    writer.writerow(['Total Invested', summary['total_invested']])
    writer.writerow(['Current Value', summary['current_value']])
    writer.writerow(['Profit/Loss', summary['profit_loss']])
    writer.writerow(['Profit/Loss %', summary['profit_loss_percentage']])
    writer.writerow([])
    writer.writerow(['Type', 'Name', 'Symbol', 'Invested', 'Current Value', 'Profit/Loss', 'Profit/Loss %'])
    for row in summary['stock_wise_profit_loss_table']:
        writer.writerow([row['type'], row['name'], row['symbol'], row['invested'], row['current_value'], row['profit_loss'], row['profit_loss_percentage']])
    response = HttpResponse(buffer.getvalue(), content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="iqs-invest-report.csv"'
    return response


def export_xlsx(summary):
    wb = Workbook()
    ws = wb.active
    ws.title = 'Portfolio Report'
    for row in [
        ["IQ\'s Invest Portfolio Report"], ['Disclaimer', DISCLAIMER], [],
        ['Total Invested', summary['total_invested']],
        ['Current Value', summary['current_value']],
        ['Profit/Loss', summary['profit_loss']],
        ['Profit/Loss %', summary['profit_loss_percentage']], [],
        ['Type', 'Name', 'Symbol', 'Invested', 'Current Value', 'Profit/Loss', 'Profit/Loss %']
    ]:
        ws.append(row)
    for row in summary['stock_wise_profit_loss_table']:
        ws.append([row['type'], row['name'], row['symbol'], row['invested'], row['current_value'], row['profit_loss'], row['profit_loss_percentage']])
    output = BytesIO()
    wb.save(output)
    output.seek(0)
    response = HttpResponse(output.read(), content_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    response['Content-Disposition'] = 'attachment; filename="iqs-invest-report.xlsx"'
    return response


def export_pdf(summary):
    output = BytesIO()
    p = canvas.Canvas(output, pagesize=A4)
    _, height = A4
    y = height - 50
    p.setFont('Helvetica-Bold', 18)
    p.drawString(50, y, "IQ\'s Invest Portfolio Report")
    y -= 30
    p.setFont('Helvetica', 9)
    p.drawString(50, y, DISCLAIMER)
    y -= 35
    p.setFont('Helvetica-Bold', 12)
    p.drawString(50, y, f"Total Invested: INR {summary['total_invested']}")
    y -= 20
    p.drawString(50, y, f"Current Value: INR {summary['current_value']}")
    y -= 20
    p.drawString(50, y, f"Profit/Loss: INR {summary['profit_loss']} ({summary['profit_loss_percentage']}%)")
    y -= 30
    p.setFont('Helvetica-Bold', 10)
    p.drawString(50, y, 'Holdings')
    y -= 18
    p.setFont('Helvetica', 8)
    for row in summary['stock_wise_profit_loss_table'][:32]:
        line = f"{row['type']} | {row['name']} | Invested {row['invested']} | Current {row['current_value']} | P/L {row['profit_loss']}"
        p.drawString(50, y, line[:110])
        y -= 14
        if y < 70:
            p.showPage()
            y = height - 50
            p.setFont('Helvetica', 8)
    p.showPage()
    p.save()
    output.seek(0)
    response = HttpResponse(output.read(), content_type='application/pdf')
    response['Content-Disposition'] = 'attachment; filename="iqs-invest-report.pdf"'
    return response
