# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: settings.spec.js >> Settings >> Verify user can navigate to Settings @smoke
- Location: tests/settings.spec.js:15:5

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://custodian.izypro.xyz/app/settings", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - complementary [ref=e4]:
    - img "Custodian Logo" [ref=e7]
    - generic [ref=e8]:
      - navigation [ref=e9]:
        - generic [ref=e10]:
          - paragraph [ref=e11]: Main
          - list [ref=e12]:
            - listitem [ref=e13]:
              - button "Overview" [ref=e14] [cursor=pointer]:
                - img [ref=e16]
                - generic [ref=e18]: Overview
            - listitem [ref=e19]:
              - button "Assets" [ref=e20] [cursor=pointer]:
                - img [ref=e22]
                - generic [ref=e25]: Assets
            - listitem [ref=e26]:
              - button "Invitations" [ref=e27] [cursor=pointer]:
                - img [ref=e29]
                - generic [ref=e32]: Invitations
            - listitem [ref=e33]:
              - button "Custodians" [ref=e34] [cursor=pointer]:
                - img [ref=e36]
                - generic [ref=e39]: Custodians
            - listitem [ref=e40]:
              - button "Beneficiaries" [ref=e41] [cursor=pointer]:
                - img [ref=e43]
                - generic [ref=e48]: Beneficiaries
            - listitem [ref=e49]:
              - button "Receivables" [ref=e50] [cursor=pointer]:
                - img [ref=e52]
                - generic [ref=e55]: Receivables
            - listitem [ref=e56]:
              - button "Transfers" [ref=e57] [cursor=pointer]:
                - img [ref=e59]
                - generic [ref=e62]: Transfers
            - listitem [ref=e63]:
              - button "Settings" [ref=e64] [cursor=pointer]:
                - img [ref=e66]
                - generic [ref=e73]: Settings
        - generic [ref=e74]:
          - paragraph [ref=e75]: Billing
          - list [ref=e76]:
            - listitem [ref=e77]:
              - button "Subscriptions" [ref=e78] [cursor=pointer]:
                - img [ref=e80]
                - generic [ref=e83]: Subscriptions
            - listitem [ref=e84]:
              - button "Outstanding Payment" [ref=e85] [cursor=pointer]:
                - img [ref=e87]
                - generic [ref=e90]: Outstanding Payment
      - generic [ref=e91]:
        - generic [ref=e92] [cursor=pointer]:
          - generic [ref=e93]: TC
          - generic [ref=e94]:
            - paragraph [ref=e95]: Testing Custodian
            - paragraph [ref=e96]: testingcstd@yopmail.com
        - button "Sign out" [ref=e97] [cursor=pointer]:
          - generic [ref=e98]:
            - img [ref=e100]
            - text: Sign out
  - generic [ref=e103]:
    - banner [ref=e104]:
      - generic [ref=e105]:
        - heading "Settings" [level=1] [ref=e107]
        - button [ref=e109] [cursor=pointer]:
          - img [ref=e110]
    - main [ref=e113]:
      - generic [ref=e114]:
        - generic [ref=e115]:
          - heading "User Settings" [level=2] [ref=e116]
          - paragraph [ref=e117]: Manage your profile details, security and user preferences.
        - generic [ref=e118]:
          - navigation [ref=e119]:
            - button "Profile" [ref=e120] [cursor=pointer]
            - button "Security" [ref=e121] [cursor=pointer]
            - button "Preferences" [ref=e122] [cursor=pointer]
          - generic [ref=e124]:
            - generic [ref=e125]:
              - heading "Profile" [level=3] [ref=e126]
              - paragraph [ref=e127]: View and update user information.
            - generic [ref=e129]:
              - generic [ref=e130]:
                - generic [ref=e131]:
                  - generic [ref=e132]: First name*
                  - textbox "First name*" [ref=e134]:
                    - /placeholder: Jane
                    - text: Testing
                - generic [ref=e135]:
                  - generic [ref=e136]: Last name*
                  - textbox "Last name*" [ref=e138]:
                    - /placeholder: Doe
                    - text: Custodian
                - generic [ref=e139]:
                  - generic [ref=e140]: Email*
                  - textbox "Email*" [disabled] [ref=e142]:
                    - /placeholder: jane@example.com
                    - text: testingcstd@yopmail.com
                - generic [ref=e143]:
                  - generic [ref=e144]:
                    - generic [ref=e145]: Country code*
                    - generic [ref=e146]:
                      - combobox "Country code*" [ref=e147]:
                        - option "Select an option" [disabled]
                        - option "AF +93"
                        - option "AL +355"
                        - option "DZ +213"
                        - option "AD +376"
                        - option "AO +244"
                        - option "AR +54"
                        - option "AM +374"
                        - option "AU +61"
                        - option "AT +43"
                        - option "AZ +994"
                        - option "BS +1"
                        - option "BH +973"
                        - option "BD +880"
                        - option "BB +1"
                        - option "BY +375"
                        - option "BE +32"
                        - option "BZ +501"
                        - option "BJ +229"
                        - option "BT +975"
                        - option "BO +591"
                        - option "BA +387"
                        - option "BW +267"
                        - option "BR +55"
                        - option "BN +673"
                        - option "BG +359"
                        - option "BF +226"
                        - option "BI +257"
                        - option "KH +855"
                        - option "CM +237"
                        - option "CA +1"
                        - option "CV +238"
                        - option "CF +236"
                        - option "TD +235"
                        - option "CL +56"
                        - option "CN +86"
                        - option "CO +57"
                        - option "KM +269"
                        - option "CG +242"
                        - option "CR +506"
                        - option "HR +385"
                        - option "CU +53"
                        - option "CY +357"
                        - option "CZ +420"
                        - option "DK +45"
                        - option "DJ +253"
                        - option "DM +1"
                        - option "DO +1"
                        - option "EC +593"
                        - option "EG +20"
                        - option "SV +503"
                        - option "GQ +240"
                        - option "ER +291"
                        - option "EE +372"
                        - option "SZ +268"
                        - option "ET +251"
                        - option "FJ +679"
                        - option "FI +358"
                        - option "FR +33"
                        - option "GA +241"
                        - option "GM +220"
                        - option "GE +995"
                        - option "DE +49"
                        - option "GH +233"
                        - option "GR +30"
                        - option "GD +1"
                        - option "GT +502"
                        - option "GN +224"
                        - option "GW +245"
                        - option "GY +592"
                        - option "HT +509"
                        - option "HN +504"
                        - option "HK +852"
                        - option "HU +36"
                        - option "IS +354"
                        - option "IN +91"
                        - option "ID +62"
                        - option "IR +98"
                        - option "IQ +964"
                        - option "IE +353"
                        - option "IL +972"
                        - option "IT +39"
                        - option "JM +1"
                        - option "JP +81"
                        - option "JO +962"
                        - option "KZ +7"
                        - option "KE +254"
                        - option "KI +686"
                        - option "XK +383"
                        - option "KW +965"
                        - option "KG +996"
                        - option "LA +856"
                        - option "LV +371"
                        - option "LB +961"
                        - option "LS +266"
                        - option "LR +231"
                        - option "LY +218"
                        - option "LI +423"
                        - option "LT +370"
                        - option "LU +352"
                        - option "MO +853"
                        - option "MG +261"
                        - option "MW +265"
                        - option "MY +60"
                        - option "MV +960"
                        - option "ML +223"
                        - option "MT +356"
                        - option "MH +692"
                        - option "MR +222"
                        - option "MU +230"
                        - option "MX +52"
                        - option "FM +691"
                        - option "MD +373"
                        - option "MC +377"
                        - option "MN +976"
                        - option "ME +382"
                        - option "MA +212"
                        - option "MZ +258"
                        - option "MM +95"
                        - option "NA +264"
                        - option "NR +674"
                        - option "NP +977"
                        - option "NL +31"
                        - option "NZ +64"
                        - option "NI +505"
                        - option "NE +227"
                        - option "NG +234" [selected]
                        - option "KP +850"
                        - option "MK +389"
                        - option "NO +47"
                        - option "OM +968"
                        - option "PK +92"
                        - option "PW +680"
                        - option "PS +970"
                        - option "PA +507"
                        - option "PG +675"
                        - option "PY +595"
                        - option "PE +51"
                        - option "PH +63"
                        - option "PL +48"
                        - option "PT +351"
                        - option "QA +974"
                        - option "RO +40"
                        - option "RU +7"
                        - option "RW +250"
                        - option "KN +1"
                        - option "LC +1"
                        - option "VC +1"
                        - option "WS +685"
                        - option "SM +378"
                        - option "ST +239"
                        - option "SA +966"
                        - option "SN +221"
                        - option "RS +381"
                        - option "SC +248"
                        - option "SL +232"
                        - option "SG +65"
                        - option "SK +421"
                        - option "SI +386"
                        - option "SB +677"
                        - option "SO +252"
                        - option "ZA +27"
                        - option "KR +82"
                        - option "SS +211"
                        - option "ES +34"
                        - option "LK +94"
                        - option "SD +249"
                        - option "SR +597"
                        - option "SE +46"
                        - option "CH +41"
                        - option "SY +963"
                        - option "TW +886"
                        - option "TJ +992"
                        - option "TZ +255"
                        - option "TH +66"
                        - option "TL +670"
                        - option "TG +228"
                        - option "TO +676"
                        - option "TT +1"
                        - option "TN +216"
                        - option "TR +90"
                        - option "TM +993"
                        - option "TV +688"
                        - option "UG +256"
                        - option "UA +380"
                        - option "AE +971"
                        - option "GB +44"
                        - option "US +1"
                        - option "UY +598"
                        - option "UZ +998"
                        - option "VU +678"
                        - option "VA +379"
                        - option "VE +58"
                        - option "VN +84"
                        - option "YE +967"
                        - option "ZM +260"
                        - option "ZW +263"
                      - img
                  - generic [ref=e148]:
                    - generic [ref=e149]: Phone number*
                    - generic [ref=e150]:
                      - generic:
                        - generic:
                          - img
                      - textbox "Phone number*" [ref=e151]:
                        - /placeholder: Enter 10-digit number
                        - text: "8038822700"
                - generic [ref=e152]:
                  - generic [ref=e153]: Security Window (days)
                  - spinbutton "Security Window (days)" [ref=e155]: "1"
                - generic [ref=e156]:
                  - generic [ref=e157]: Country
                  - generic [ref=e158]:
                    - combobox "Country" [ref=e159]:
                      - option "Select your country" [disabled]
                      - option "Afghanistan"
                      - option "Albania"
                      - option "Algeria"
                      - option "Andorra"
                      - option "Angola"
                      - option "Argentina"
                      - option "Armenia"
                      - option "Australia"
                      - option "Austria"
                      - option "Azerbaijan"
                      - option "Bahamas"
                      - option "Bahrain"
                      - option "Bangladesh"
                      - option "Barbados"
                      - option "Belarus"
                      - option "Belgium"
                      - option "Belize"
                      - option "Benin"
                      - option "Bhutan"
                      - option "Bolivia"
                      - option "Bosnia and Herzegovina"
                      - option "Botswana"
                      - option "Brazil"
                      - option "Brunei"
                      - option "Bulgaria"
                      - option "Burkina Faso"
                      - option "Burundi"
                      - option "Cambodia"
                      - option "Cameroon"
                      - option "Canada"
                      - option "Cape Verde"
                      - option "Central African Republic"
                      - option "Chad"
                      - option "Chile"
                      - option "China"
                      - option "Colombia"
                      - option "Comoros"
                      - option "Congo"
                      - option "Costa Rica"
                      - option "Croatia"
                      - option "Cuba"
                      - option "Cyprus"
                      - option "Czech Republic"
                      - option "Denmark"
                      - option "Djibouti"
                      - option "Dominica"
                      - option "Dominican Republic"
                      - option "Ecuador"
                      - option "Egypt"
                      - option "El Salvador"
                      - option "Equatorial Guinea"
                      - option "Eritrea"
                      - option "Estonia"
                      - option "Eswatini"
                      - option "Ethiopia"
                      - option "Fiji"
                      - option "Finland"
                      - option "France"
                      - option "Gabon"
                      - option "Gambia"
                      - option "Georgia"
                      - option "Germany"
                      - option "Ghana"
                      - option "Greece"
                      - option "Grenada"
                      - option "Guatemala"
                      - option "Guinea"
                      - option "Guinea-Bissau"
                      - option "Guyana"
                      - option "Haiti"
                      - option "Honduras"
                      - option "Hong Kong"
                      - option "Hungary"
                      - option "Iceland"
                      - option "India"
                      - option "Indonesia"
                      - option "Iran"
                      - option "Iraq"
                      - option "Ireland"
                      - option "Israel"
                      - option "Italy"
                      - option "Jamaica"
                      - option "Japan"
                      - option "Jordan"
                      - option "Kazakhstan"
                      - option "Kenya"
                      - option "Kiribati"
                      - option "Kosovo"
                      - option "Kuwait"
                      - option "Kyrgyzstan"
                      - option "Laos"
                      - option "Latvia"
                      - option "Lebanon"
                      - option "Lesotho"
                      - option "Liberia"
                      - option "Libya"
                      - option "Liechtenstein"
                      - option "Lithuania"
                      - option "Luxembourg"
                      - option "Macao"
                      - option "Madagascar"
                      - option "Malawi"
                      - option "Malaysia"
                      - option "Maldives"
                      - option "Mali"
                      - option "Malta"
                      - option "Marshall Islands"
                      - option "Mauritania"
                      - option "Mauritius"
                      - option "Mexico"
                      - option "Micronesia"
                      - option "Moldova"
                      - option "Monaco"
                      - option "Mongolia"
                      - option "Montenegro"
                      - option "Morocco"
                      - option "Mozambique"
                      - option "Myanmar"
                      - option "Namibia"
                      - option "Nauru"
                      - option "Nepal"
                      - option "Netherlands"
                      - option "New Zealand"
                      - option "Nicaragua"
                      - option "Niger"
                      - option "Nigeria" [selected]
                      - option "North Korea"
                      - option "North Macedonia"
                      - option "Norway"
                      - option "Oman"
                      - option "Pakistan"
                      - option "Palau"
                      - option "Palestine"
                      - option "Panama"
                      - option "Papua New Guinea"
                      - option "Paraguay"
                      - option "Peru"
                      - option "Philippines"
                      - option "Poland"
                      - option "Portugal"
                      - option "Qatar"
                      - option "Romania"
                      - option "Russia"
                      - option "Rwanda"
                      - option "Saint Kitts and Nevis"
                      - option "Saint Lucia"
                      - option "Saint Vincent and the Grenadines"
                      - option "Samoa"
                      - option "San Marino"
                      - option "Sao Tome and Principe"
                      - option "Saudi Arabia"
                      - option "Senegal"
                      - option "Serbia"
                      - option "Seychelles"
                      - option "Sierra Leone"
                      - option "Singapore"
                      - option "Slovakia"
                      - option "Slovenia"
                      - option "Solomon Islands"
                      - option "Somalia"
                      - option "South Africa"
                      - option "South Korea"
                      - option "South Sudan"
                      - option "Spain"
                      - option "Sri Lanka"
                      - option "Sudan"
                      - option "Suriname"
                      - option "Sweden"
                      - option "Switzerland"
                      - option "Syria"
                      - option "Taiwan"
                      - option "Tajikistan"
                      - option "Tanzania"
                      - option "Thailand"
                      - option "Timor-Leste"
                      - option "Togo"
                      - option "Tonga"
                      - option "Trinidad and Tobago"
                      - option "Tunisia"
                      - option "Turkey"
                      - option "Turkmenistan"
                      - option "Tuvalu"
                      - option "Uganda"
                      - option "Ukraine"
                      - option "United Arab Emirates"
                      - option "United Kingdom"
                      - option "United States"
                      - option "Uruguay"
                      - option "Uzbekistan"
                      - option "Vanuatu"
                      - option "Vatican City"
                      - option "Venezuela"
                      - option "Vietnam"
                      - option "Yemen"
                      - option "Zambia"
                      - option "Zimbabwe"
                    - img
              - generic [ref=e160]:
                - generic [ref=e161]: Address
                - textbox "Address" [ref=e162]:
                  - /placeholder: Enter your address
                  - text: No 2 Sodiq Street, Seaflow Estate, Ifako-Gbagada
              - generic [ref=e163]:
                - button "Cancel" [ref=e164] [cursor=pointer]
                - button "Save changes" [disabled] [ref=e165]
```

# Test source

```ts
  1  | class DashboardPage {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  | 
  5  |         //Navigation
  6  |         // this.overviewButton = page.getByRole('button', { name: 'Overview' });
  7  |         // this.assetsButton = page.getByRole('button', { name: 'Assets'});
  8  |         // this.invitationsButton = page.getByRole('button', { name: 'Invitations'});
  9  |         // this.custodiansButton = page.getByRole('button', { name: 'Custodians' });
  10 |         // this.beneficiariesButton = page.getByRole('button', { name: 'Beneficiaries' });
  11 |         // this.receivablesButton = page.getByRole('button', { name: 'Receivables' });
  12 |         // this.transfersButton = page.getByRole('button', { name: 'Transfers' });
  13 |         // this.settingsButton = page.getByRole('button', { name: 'Settings' });
  14 |         // this.subscriptionsButton = page.getByRole('button', { name: 'Subscriptions' });
  15 |         // this.outstandingPaymentButton = page.getByRole('button', { name: 'Outstanding Payment' });
  16 |         this.signOutButton = page.getByRole('button', { name: 'Sign out' })
  17 | 
  18 |     }
  19 | 
  20 |     async goToOverview() {
  21 |         await this.overviewButton.click();
  22 |     }
  23 | 
  24 |     async goToAssets() {
  25 |         await this.page.goto(`${process.env.BASE_URL}app/assets`);
  26 |     }
  27 | 
  28 |     async goToBeneficiaries() {
  29 |         await this.page.goto(`${process.env.BASE_URL}app/beneficiaries`);
  30 |     }
  31 | 
  32 |     async goToCustodians() {
  33 |         await this.page.goto(`${process.env.BASE_URL}app/custodians`);
  34 |     }
  35 | 
  36 |     async goToReceivables() {
  37 |         await this.page.goto(`${process.env.BASE_URL}app/receivables`);
  38 |     }
  39 | 
  40 |     async goToTransfers() {
  41 |         await this.page.goto(`${process.env.BASE_URL}app/transfers`);
  42 |     }
  43 | 
  44 |     async goToSettings() {
> 45 |         await this.page.goto(`${process.env.BASE_URL}app/settings`);
     |                         ^ Error: page.goto: Test timeout of 30000ms exceeded.
  46 |     }
  47 | 
  48 |     async goToSubscriptions() {
  49 |         await this.page.goto(`${process.env.BASE_URL}app/billing/subscriptions`);
  50 |     }
  51 | 
  52 |     async goToOutstandingPayments() {
  53 |         await this.page.goto(`${process.env.BASE_URL}app/billing/outstanding-payment`);
  54 |     }
  55 | 
  56 |     async signOut() {
  57 |         await this.signOutButton.click();
  58 |     }
  59 | }
  60 | 
  61 | module.exports = DashboardPage;
```