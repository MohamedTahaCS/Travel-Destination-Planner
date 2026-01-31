import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencySymbol'
})
export class CurrencySymbolPipe implements PipeTransform {
  private currencyMap: { [key: string]: string } = {
    // Major currencies
    'Euro': '€',
    'United States dollar': '$',
    'US Dollar': '$',
    'Dollar': '$',
    'British pound': '£',
    'Pound sterling': '£',
    'Japanese yen': '¥',
    'Chinese yuan': '¥',
    'Indian rupee': '₹',
    'Russian ruble': '₽',
    'Swiss franc': 'CHF',
    'Canadian dollar': 'C$',
    'Australian dollar': 'A$',
    'New Zealand dollar': 'NZ$',
    'South African rand': 'R',
    'Brazilian real': 'R$',
    'Mexican peso': 'Mex$',
    'Argentine peso': '$',
    'Turkish lira': '₺',
    'South Korean won': '₩',
    'Thai baht': '฿',
    'Singapore dollar': 'S$',
    'Hong Kong dollar': 'HK$',
    'Swedish krona': 'kr',
    'Norwegian krone': 'kr',
    'Danish krone': 'kr',
    'Polish złoty': 'zł',
    'Czech koruna': 'Kč',
    'Hungarian forint': 'Ft',
    'Israeli new shekel': '₪',
    'Saudi riyal': '﷼',
    'UAE dirham': 'د.إ',
    'Egyptian pound': 'E£',
    'Nigerian naira': '₦',
    'Kenyan shilling': 'KSh',
    'Pakistani rupee': '₨',
    'Bangladeshi taka': '৳',
    'Vietnamese đồng': '₫',
    'Indonesian rupiah': 'Rp',
    'Philippine peso': '₱',
    'Malaysian ringgit': 'RM',
    'Chilean peso': '$',
    'Colombian peso': '$',
    'Peruvian sol': 'S/',
    'Uruguayan peso': '$U',
    'Costa Rican colón': '₡',
    'Guatemalan quetzal': 'Q',
    'Panamanian balboa': 'B/.',
    'Moroccan dirham': 'د.م.',
    'Tunisian dinar': 'د.ت',
    'Algerian dinar': 'د.ج',
    'Libyan dinar': 'ل.د',
    'Jordanian dinar': 'د.ا',
    'Kuwaiti dinar': 'د.ك',
    'Bahraini dinar': 'ب.د',
    'Omani rial': 'ر.ع.',
    'Qatari riyal': 'ر.ق',
    'Iranian rial': '﷼',
    'Iraqi dinar': 'ع.د',
    'Lebanese pound': 'ل.ل',
    'Syrian pound': '£S',
    'Yemeni rial': '﷼',
    'Afghan afghani': '؋',
    'Uzbekistani som': 'so\'m',
    'Kazakhstani tenge': '₸',
    'Georgian lari': '₾',
    'Armenian dram': '֏',
    'Azerbaijani manat': '₼',
    'Belarusian ruble': 'Br',
    'Ukrainian hryvnia': '₴',
    'Moldovan leu': 'L',
    'Romanian leu': 'lei',
    'Bulgarian lev': 'лв',
    'Serbian dinar': 'дин',
    'Croatian kuna': 'kn',
    'Bosnian convertible mark': 'KM',
    'Macedonian denar': 'ден',
    'Albanian lek': 'L',
    'Icelandic króna': 'kr',
    'Faroese króna': 'kr',
    'Greenlandic krone': 'kr',
    'CFP franc': '₣',
    'West African CFA franc': 'CFA',
    'Central African CFA franc': 'FCFA',
    'Comorian franc': 'CF',
    'Djiboutian franc': 'Fdj',
    'Eritrean nakfa': 'Nfk',
    'Ethiopian birr': 'Br',
    'Gambian dalasi': 'D',
    'Ghanaian cedi': '₵',
    'Guinean franc': 'Fr',
    'Lesotho loti': 'L',
    'Liberian dollar': 'L$',
    'Malagasy ariary': 'Ar',
    'Malawian kwacha': 'MK',
    'Mauritanian ouguiya': 'UM',
    'Mauritian rupee': '₨',
    'Mozambican metical': 'MT',
    'Namibian dollar': 'N$',
    'Rwandan franc': 'Fr',
    'São Tomé and Príncipe dobra': 'Db',
    'Seychellois rupee': '₨',
    'Sierra Leonean leone': 'Le',
    'Somali shilling': 'Sh',
    'South Sudanese pound': '£',
    'Sudanese pound': '£',
    'Swazi lilangeni': 'L',
    'Tanzanian shilling': 'Sh',
    'Ugandan shilling': 'Sh',
    'Zambian kwacha': 'ZK',
    'Zimbabwean dollar': 'Z$',
    'Botswana pula': 'P',
    'Burundian franc': 'Fr',
    'Cape Verdean escudo': '$',
    'Angolan kwanza': 'Kz'
  };

  transform(currencyName: string): string {
    if (!currencyName) return '';
    
    // Check if it's already a symbol
    if (currencyName.length <= 3 && /[^\w\s]/.test(currencyName)) {
      return currencyName;
    }
    
    // Try to find exact match
    if (this.currencyMap[currencyName]) {
      return this.currencyMap[currencyName];
    }
    
    // Try partial match
    for (const key in this.currencyMap) {
      if (currencyName.toLowerCase().includes(key.toLowerCase()) || 
          key.toLowerCase().includes(currencyName.toLowerCase())) {
        return this.currencyMap[key];
      }
    }
    
    // Return first 3 characters as fallback
    return currencyName.substring(0, 3).toUpperCase();
  }
}
