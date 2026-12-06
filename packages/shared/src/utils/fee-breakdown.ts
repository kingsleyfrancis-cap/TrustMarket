/**
 * Split an amount into platform fee and seller net.
 * Amounts are strings with exactly 2 decimals; math is done in integer cents.
 * The fee percent allows up to 2 decimals and the fee rounds half up.
 * @example
 * feeBreakdown('100.00', 5) // { fee: '5.00', net: '95.00' }
 */
export function feeBreakdown(amount: string, feePercent: number): { fee: string; net: string } {
    if (!/^\d+\.\d{2}$/.test(amount)) {
        throw new Error(`Invalid amount format: ${amount}`);
    }
    const basisPoints = Math.round(feePercent * 100);
    if (!(feePercent >= 0 && feePercent <= 100) || Math.abs(basisPoints - feePercent * 100) > 1e-6) {
        throw new Error(`Invalid fee percent: ${feePercent}`);
    }
    const total = BigInt(amount.replace('.', ''));
    const fee = (total * BigInt(basisPoints) + BigInt(5000)) / BigInt(10000);
    const format = (cents: bigint) => {
        const s = cents.toString().padStart(3, '0');
        return `${s.slice(0, -2)}.${s.slice(-2)}`;
    };
    return { fee: format(fee), net: format(total - fee) };
}
