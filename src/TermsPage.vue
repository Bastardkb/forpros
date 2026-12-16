<script setup lang="ts">
import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import { BRAND, company, SALES_EMAIL, SITE_URL } from './content'

// The terms are English only. i18n still drives the header and footer, and resets the
// tab title on a language change, so keep the title in step with the locale.
const { locale } = useI18n()
watchEffect(() => {
  void locale.value
  document.title = `Terms and conditions | ${BRAND}`
})

const siteHost = SITE_URL.replace(/^https?:\/\//, '')
</script>

<template>
  <div id="top" class="flex min-h-svh flex-col border-t-[3px] border-base-content font-sans">
    <AppHeader home-href="/" />
    <main class="flex-1 py-14">
      <article class="wrap terms max-w-[760px]">
        <h1 class="h-section mt-2">General terms and conditions of sale and delivery</h1>

        <h2>Article 1: Definitions</h2>
        <p>In these general terms and conditions:</p>
        <p>
          1.1. <strong>Seller</strong>: {{ company.operator }}, sole trader, trading as
          “{{ BRAND }}”, established and having its office at Oudelandstraat 60, 3312 JS
          Dordrecht, the Netherlands, registered in the Trade Register of the Netherlands Chamber
          of Commerce (KvK) under number {{ company.kvk }}.
        </p>
        <p>
          1.2. <strong>Buyer</strong>: any natural or legal person who places an order with
          Seller.
        </p>
        <p>
          1.3. <strong>Agreement</strong>: the purchase agreement between Seller and Buyer under
          which Seller delivers goods to Buyer.
        </p>

        <h2>Article 2: Applicability</h2>
        <p>
          2.1. These terms and conditions apply to every offer, order and Agreement between Seller
          and Buyer, to the exclusion of any other general terms and conditions or purchasing
          conditions used by Buyer.
        </p>
        <p>
          2.2. By requesting a quotation from Seller and/or placing an order with Seller, Buyer
          expressly agrees to the applicability and content of these terms and conditions.
          Deviations from these terms and conditions are valid only if they have been expressly
          agreed in writing.
        </p>
        <p>
          2.3. If one or more provisions of these terms and conditions are void or are annulled,
          the remaining provisions remain fully applicable. Seller and Buyer will then consult
          each other to agree on new provisions to replace the void or voidable provisions,
          respecting the purpose and intent of the original provision(s) as far as possible.
        </p>
        <p>
          2.4. All rights and claims stipulated for the benefit of Seller in these terms and
          conditions and in any further agreements also apply to intermediaries and other third
          parties engaged by Seller in performing the Agreement, unless those parties have
          expressly stipulated otherwise.
        </p>

        <h2>Article 3: Formation of the Agreement</h2>
        <p>
          3.1. All offers from Seller are without obligation. Seller is entitled to change prices,
          in particular, but not only, when this is required by (statutory) regulations or when
          Seller’s production and/or purchasing costs have risen.
        </p>
        <p>
          3.2. An Agreement is formed only once Seller has accepted and confirmed Buyer’s order,
          or has started performing the Agreement in a way that was apparent to Buyer. Seller has
          the right to refuse orders or to attach special conditions to delivery. If Seller does
          not accept Buyer’s order, Buyer will be notified within five (5) working days of receipt
          of the order.
        </p>

        <h2>Article 4: Offers and prices</h2>
        <p>
          4.1. Prices stated for the goods offered are in euros, excluding VAT and excluding
          handling and shipping costs and any taxes or other levies, unless stated otherwise or
          agreed otherwise in writing.
        </p>
        <p>
          4.2. If the prices of the goods and services offered rise by more than 10% between the
          moment Buyer orders and the moment Seller delivers the order, Buyer has the right to
          cancel the order or dissolve the Agreement within five (5) working days of Seller’s
          notice of the price increase. If Seller receives no notice from Buyer within these five
          (5) working days, Buyer is deemed to have accepted the price increase.
        </p>
        <p>
          4.3. All prices, specifications and other descriptions of goods and/or services that
          Seller gives on its website are given with care. Seller cannot, however, guarantee that
          this information is correct or that no deviations from it will occur. Seller is not
          bound by agreements entered into on the basis of incorrect information on its website,
          and therefore has the right to refuse such orders and/or to annul or dissolve such
          agreements.
        </p>

        <h2>Article 5: Samples and images</h2>
        <p>
          5.1. If Buyer has been shown a sample or model, it is deemed to have been provided as an
          indication only, unless it has been expressly agreed that the goods to be delivered
          will correspond to it exactly.
        </p>
        <p>
          5.2. Colours shown in Seller’s web shop may differ from the actual colours. How
          accurately colours are shown depends on the settings of Buyer’s monitor and graphics
          card. Buyer therefore cannot derive any rights from the colours shown in the web shop.
        </p>

        <h2>Article 6: Delivery</h2>
        <p>6.1. Delivery takes place by sending the goods to the address given by Buyer.</p>
        <p>
          6.2. Seller is obliged to deliver in the manner specified by Buyer only once Buyer has
          paid Seller the full amount owed.
        </p>
        <p>6.3. Risk in the delivered goods passes to Buyer at the moment of delivery.</p>
        <p>
          6.4. If Buyer does not take delivery of the ordered goods, or does not do so at the
          agreed place and time, Buyer is in default without any notice of default being
          required. In that case Seller is entitled to store the goods at Buyer’s expense and
          risk or to dissolve the Agreement with Buyer, without prejudice to Seller’s right to
          claim full compensation.
        </p>

        <h2>Article 7: Delivery times</h2>
        <p>
          7.1. Delivery times stated on Seller’s website are indicative. Buyer will receive the
          order with due speed and no later than thirty (30) working days after the Agreement is
          formed, unless Seller indicates otherwise, in which case Buyer will be informed in good
          time. Exceeding the delivery time does not entitle Buyer to compensation.
        </p>
        <p>
          7.2. If the agreed delivery time is exceeded, Buyer has no right to dissolve the
          Agreement, unless the delay is such that Buyer cannot reasonably be expected to keep
          (the relevant part of) the Agreement in force.
        </p>

        <h2>Article 8: Shipping and delivery costs</h2>
        <p>
          Buyer must pay the transport and delivery costs. Seller will inform Buyer of the amount
          of these costs with the offer and/or the order.
        </p>

        <h2>Article 9: Payment</h2>
        <p>
          9.1. Buyer must pay the amount owed to Seller immediately after placing the order.
          Seller’s order confirmation also serves as the invoice.
        </p>
        <p>
          9.2. Buyer must pay the amount owed without deduction or set-off, no later than fourteen
          (14) days after the date the order was placed.
        </p>
        <p>
          9.3. Buyer can pay using one of the payment methods offered during the ordering process.
          Further (payment or ordering) conditions may apply to Buyer’s order. For payment by bank
          transfer, the date of payment is the date the amount is credited to Seller’s bank
          account.
        </p>
        <p>
          9.4. If Buyer has not paid the full amount owed within the payment term above, Buyer is
          in default by operation of law, without any notice of default or demand being required.
          From the moment of default, Buyer owes interest of 1% per month, or part of a month, on
          the unpaid amount until the day of payment in full. If the statutory interest rate
          exceeds 12% per year, Buyer owes the statutory interest instead.
        </p>
        <p>
          9.5. Unless agreed otherwise, invoices must be paid without suspension or set-off within
          14 days of the invoice date. If payment is not made within that term, Seller may
          suspend deliveries and work without further notice of default, and Buyer (where not
          acting in the course of a profession or business) owes the statutory interest and the
          extrajudicial collection costs set by the Dutch Extrajudicial Collection Costs Decree
          (Besluit vergoeding voor buitengerechtelijke incassokosten), to the extent that the
          outstanding amount, after default has occurred, is not paid within 14 days of a
          reminder.
        </p>
        <p>
          9.6. Where Buyer acted in the course of a profession or business, Seller claims
          compensation for extrajudicial (collection) costs. By way of derogation from Article
          6:96(4) of the Dutch Civil Code and from the Extrajudicial Collection Costs Decree, these
          costs are fixed in advance at 15% of the total outstanding principal, with a minimum of
          €75, for every invoice left wholly or partly unpaid.
        </p>
        <p>
          9.7. If Buyer does not pay on time or in full, Seller also has the right to suspend or
          dissolve the Agreement concerned and any related agreements, without prejudice to
          Seller’s right to claim compensation for the damage it has suffered.
        </p>

        <h2>Article 10: Warranty</h2>
        <p>
          10.1. Seller warrants that the goods sold and delivered to Buyer meet, on delivery, the
          requirements for use that can reasonably be expected of those goods.
        </p>
        <p>
          10.2. Without prejudice to the rest of this article, the warranty does not cover normal
          wear and tear, nor the following cases:
        </p>
        <ol class="alpha">
          <li>
            changes have been made in or to the goods, including repairs carried out without
            Seller’s permission;
          </li>
          <li>defects result from improper use or use not in line with the goods’ purpose;</li>
          <li>
            damage to the goods was caused by intent, gross fault, carelessness or negligence on
            Buyer’s part.
          </li>
        </ol>
        <p>
          10.3. Any warranty (period) granted by the manufacturer applies to the goods sold and
          delivered by Seller. Unless stated otherwise, Seller gives a one-year warranty on the
          goods or products it delivers.
        </p>

        <h2>Article 11: Reporting defects within 5 working days</h2>
        <p>
          11.1. Buyer must inspect, or have inspected, the goods delivered by Seller on delivery or
          as soon as possible afterwards. Buyer must check in particular whether the delivery
          conforms to the Agreement: whether the right goods were delivered in the right
          quantities, and whether the goods meet the quality requirements that can reasonably be
          expected of them.
        </p>
        <p>
          11.2. Visible defects or shortages must be reported to Seller in writing within five (5)
          working days of delivery.
        </p>
        <p>
          11.3. Hidden defects must be reported to Seller in writing within five (5) working days
          of discovery, and no later than one month after delivery.
        </p>
        <p>
          11.4. If Buyer’s complaint is justified, Seller may choose either to replace the rejected
          product at Seller’s expense or to credit Buyer with an amount equal to the price Buyer
          owes for the rejected product. In that case Seller is not obliged to compensate any
          damage suffered by Buyer.
        </p>
        <p>
          11.5. If Buyer has not reported any defects within the term(s) above, the delivery is
          deemed to have been carried out completely and correctly. Complaints of any kind then
          have no value or legal effect and will no longer be handled by Seller.
        </p>
        <p>
          11.6. Complaints do not entitle Buyer to suspend payment of an invoice, unless Seller
          expressly agrees to this in writing.
        </p>
        <p>
          11.7. Seller reserves the right to refuse returned goods, or to refund only part of the
          amount already paid, if there is reason to believe the goods have been opened, used or
          damaged through Buyer’s fault. In that case Seller has the right to deduct the loss in
          value of the product resulting from this damage from the amount to be refunded to
          Buyer.
        </p>

        <h2>Article 12: Retention of title</h2>
        <p>
          12.1. All goods delivered by Seller remain its property until all of its claims, on
          whatever grounds, have been paid in full, together with any interest and costs owed on
          them.
        </p>
        <p>
          12.2. As long as payment has not been made in full and Buyer is in default, or Seller
          has good reason to fear that Buyer will be in default, Seller may reclaim the delivered
          goods immediately, without prior notice of default. Buyer authorises Seller to enter
          its premises and buildings for this purpose.
        </p>
        <p>
          12.3. After delivery, the risk in goods subject to retention of title under paragraph 1
          of this article lies with Buyer.
        </p>

        <h2>Article 13: Liability</h2>
        <p>
          13.1. Seller’s liability towards Buyer, on whatever grounds, is limited to the purchase
          price of the product concerned.
        </p>
        <p>
          13.2. Seller is never liable for damage that arises if Buyer assembles goods bought from
          Seller for use, nor for indirect damage to Buyer or third parties (including
          consequential damage, lost turnover and profit, loss of data and non-material damage)
          related to or arising from the Agreement or the use of the goods ordered by Buyer.
        </p>
        <p>
          13.3. Seller is not liable for the website, the telecommunications infrastructure
          and/or other communications failing to work or working inadequately, nor for any
          consequences of this. The content of Seller’s website and of all other statements by
          Seller on the internet has been compiled with the greatest care. Seller cannot,
          however, give any guarantees about the nature, accuracy or content of that information.
          Seller is therefore not liable for common errors, inaccuracies, misunderstandings,
          delays or unclearly received orders and messages resulting from the use of the internet
          or any other (electronic) means of communication between Buyer and Seller, nor for the
          consequences of using that information. Seller further excludes all liability for
          advice it gives and answers it gives to questions, except in the case of intent or
          gross fault on Seller’s part.
        </p>

        <h2>Article 14: Force majeure</h2>
        <p>
          Seller is not obliged to fulfil one or more obligations, other than obligations to pay
          money, if it is prevented from doing so by force majeure. Force majeure includes a
          failure by engaged third parties or suppliers for which Seller cannot be held
          accountable, and any situation over which Seller has no actual (decisive) control.
        </p>

        <h2>Article 15: Privacy</h2>
        <p>
          15.1. Seller respects the privacy of all visitors to its website and ensures that
          personal data is treated confidentially. Personal data will be used only to process the
          order in full.
        </p>
        <p>
          15.2. Seller will not provide personal data to third parties not affiliated with
          Seller, unless Buyer has given explicit consent or this is necessary for Seller to meet
          its obligations or legal requirements.
        </p>
        <p>
          15.3. The website may contain third-party advertisements or links to other websites.
          Seller has no influence on the privacy policies of these third parties or their sites
          and is therefore not responsible for them.
        </p>

        <h2>Article 16: Consumer right of withdrawal</h2>
        <p>
          16.1. When buying goods, a Buyer who is a consumer may dissolve the Agreement without
          giving reasons (right of withdrawal) for 14 days. This cooling-off period starts on the
          day after the consumer receives the product.
        </p>
        <p>
          16.2. During the cooling-off period the consumer will handle the goods and packaging
          with care. The consumer will unpack or use the product only to the extent needed to
          decide whether to keep it. If the consumer exercises the right of withdrawal, they will
          return the product to Seller with all accessories supplied and, where reasonably
          possible, in its original condition and packaging, following the reasonable and clear
          instructions provided by Seller. The cost of returning the product is borne by the
          consumer.
        </p>
        <p>
          16.3. The consumer does not have the right referred to in paragraph 3 if Seller and the
          consumer have agreed a different delivery term, or if the delay in delivery cannot be
          attributed to Seller, or if performance has not already become permanently impossible.
        </p>
        <p>
          16.4. If performance is permanently impossible because the purchased item is not
          available, the consumer must be informed as soon as possible and is entitled to a
          refund of the amount paid to Seller. Seller will make this refund within thirty (30)
          days of informing the consumer that delivery is impossible.
        </p>

        <h2>Article 17: Exclusion of the right of withdrawal</h2>
        <p>
          17.1. Seller may exclude Buyer’s right of withdrawal in the situations described in
          paragraph 2. The exclusion applies only if Seller stated it clearly in the offer, or at
          least in good time before the Agreement was concluded.
        </p>
        <p>17.2. The right of withdrawal may be excluded for products:</p>
        <ol class="alpha">
          <li>made by Seller in accordance with Buyer’s specifications;</li>
          <li>that are clearly personal in nature;</li>
          <li>that by their nature cannot be returned;</li>
          <li>that can spoil or become outdated quickly;</li>
          <li>
            whose price is tied to fluctuations on the financial market over which Seller has no
            influence;
          </li>
          <li>audio and video recordings and computer software whose seal Buyer has broken;</li>
          <li>designated by Seller, including products with (specific) keyboard switches.</li>
        </ol>
        <p>
          17.3. <strong>Custom orders.</strong> For custom orders (such as pre-built products with
          custom switches), the right of withdrawal does not apply.
        </p>

        <h2>Article 18: Applicable law and choice of forum</h2>
        <p>
          18.1. All orders and agreements between Seller and Buyer are governed exclusively by
          Dutch law. The United Nations Convention on Contracts for the International Sale of
          Goods (CISG) does not apply.
        </p>
        <p>
          18.2. All disputes arising from or related to a legal relationship between the parties
          to which these general terms and conditions apply will, in the first instance, be
          settled exclusively by the competent court of the District Court of Rotterdam, Dordrecht
          location.
        </p>

        <p class="muted mt-10">
          Seller provided these general terms and conditions to Buyer before the Agreement was
          concluded by offering the option to download and save them during the ordering
          process. They are also available for inspection at Seller’s office in Dordrecht and
          will be sent to Buyer again free of charge on first request. They can be found online
          at
          <a class="link" :href="SITE_URL">{{ siteHost }}</a
          >.
        </p>
      </article>
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
@reference './style.css';

.terms h2 {
  @apply mt-10 mb-3 font-display text-xl leading-[1.15] font-black tracking-[-0.02em];
}
.terms p {
  @apply mt-3;
}
.terms ol.alpha {
  @apply mt-2 list-[lower-alpha] space-y-1 pl-6;
}
</style>
