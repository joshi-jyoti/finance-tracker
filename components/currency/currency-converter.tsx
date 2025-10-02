"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useGetExchangeRatesQuery } from "@/lib/services/exchangeRateApi"
import { convertCurrency, formatCurrency } from "@/lib/utils/currency"
import { ArrowRightLeft, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const POPULAR_CURRENCIES = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "INR", "MXN"]

export function CurrencyConverter() {
  const { data: exchangeData, isLoading, error } = useGetExchangeRatesQuery("USD")
  const [amount, setAmount] = useState("100")
  const [fromCurrency, setFromCurrency] = useState("USD")
  const [toCurrency, setToCurrency] = useState("EUR")

  const rates = exchangeData?.conversion_rates || {}
  const allCurrencies = Object.keys(rates).sort()
  const popularCurrencies = allCurrencies.filter((c) => POPULAR_CURRENCIES.includes(c))
  const otherCurrencies = allCurrencies.filter((c) => !POPULAR_CURRENCIES.includes(c))

  const convertedAmount =
    amount && rates[fromCurrency] && rates[toCurrency]
      ? convertCurrency(Number.parseFloat(amount), fromCurrency, toCurrency, rates)
      : 0

  const handleSwap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Currency Converter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-destructive/10 p-4 text-destructive">
            <p className="font-medium">Error loading exchange rates</p>
            <p className="text-sm">Please check your API key configuration</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg sm:text-xl">Currency Converter</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount" className="text-sm">
              Amount
            </Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={isLoading}
              className="text-base"
            />
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
            <div className="space-y-2">
              <Label htmlFor="from" className="text-sm">
                From
              </Label>
              <Select value={fromCurrency} onValueChange={setFromCurrency} disabled={isLoading}>
                <SelectTrigger id="from" className="text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {popularCurrencies.length > 0 && (
                    <>
                      <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">Popular</div>
                      {popularCurrencies.map((currency) => (
                        <SelectItem key={currency} value={currency}>
                          {currency}
                        </SelectItem>
                      ))}
                      <div className="my-1 h-px bg-border" />
                      <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">All Currencies</div>
                    </>
                  )}
                  {otherCurrencies.map((currency) => (
                    <SelectItem key={currency} value={currency}>
                      {currency}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={handleSwap}
              className="mb-0 shrink-0 bg-transparent"
              disabled={isLoading}
            >
              <ArrowRightLeft className="h-4 w-4" />
            </Button>

            <div className="space-y-2">
              <Label htmlFor="to" className="text-sm">
                To
              </Label>
              <Select value={toCurrency} onValueChange={setToCurrency} disabled={isLoading}>
                <SelectTrigger id="to" className="text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {popularCurrencies.length > 0 && (
                    <>
                      <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">Popular</div>
                      {popularCurrencies.map((currency) => (
                        <SelectItem key={currency} value={currency}>
                          {currency}
                        </SelectItem>
                      ))}
                      <div className="my-1 h-px bg-border" />
                      <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">All Currencies</div>
                    </>
                  )}
                  {otherCurrencies.map((currency) => (
                    <SelectItem key={currency} value={currency}>
                      {currency}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center rounded-lg bg-muted p-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <div className="rounded-lg bg-muted p-4">
              <p className="text-xs sm:text-sm text-muted-foreground">Converted Amount</p>
              <p className="text-xl sm:text-2xl font-bold break-all">{formatCurrency(convertedAmount, toCurrency)}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                1 {fromCurrency} = {rates[toCurrency]?.toFixed(4)} {toCurrency}
              </p>
            </div>
          )}

          {exchangeData && (
            <p className="text-xs text-muted-foreground">
              Last updated: {new Date(exchangeData.time_last_update_utc).toLocaleString()}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
