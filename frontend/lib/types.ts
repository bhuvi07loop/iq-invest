export type AssetType = 'STOCK' | 'US_STOCK' | 'OPTION' | 'MUTUAL_FUND' | 'CASH' | 'OTHER';
export interface Portfolio { id: number; name: string; description?: string; base_currency: string; }
export interface SummaryRow { id:number; type:string; name:string; symbol:string; invested:number; current_value:number; profit_loss:number; profit_loss_percentage:number; }
export interface PortfolioSummary {
  portfolio_id:number; portfolio_name:string; total_invested:number; current_value:number; profit_loss:number; profit_loss_percentage:number; today_gain_loss:number;
  asset_allocation:Record<string,number>; sector_allocation:Record<string,number>;
  monthly_investment_chart:{month:string;amount:number}[]; portfolio_growth_chart:{month:string;value:number}[];
  stock_wise_profit_loss_table:SummaryRow[]; risk_score:number; diversification_score:number; disclaimer:string;
}
