from decimal import Decimal
from django.test import TestCase
from .services.calculations import fd_maturity, rd_maturity, sip_future_value

class CalculationTests(TestCase):
    def test_fd_maturity(self):
        self.assertGreater(fd_maturity(Decimal('10000'), Decimal('7'), 12), Decimal('10000'))

    def test_rd_maturity(self):
        self.assertGreater(rd_maturity(Decimal('1000'), Decimal('7'), 12), Decimal('12000'))

    def test_sip_future_value(self):
        self.assertGreater(sip_future_value(Decimal('1000'), Decimal('12'), 12), Decimal('12000'))
