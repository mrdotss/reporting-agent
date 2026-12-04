import type { Language } from "@/lib/messages/language"

/**
 * The message catalog: every fixed string a document or an interface presents, in
 * both declared languages (Requirements 15.2, 15.5, 15.10).
 *
 * ## Why this file exists at all, given the agent has the same map
 *
 * `agent/src/reporting_agent/messages/catalog.v1.json` is the other half. The app
 * does **not** import it: reaching across the monorepo path would tie the web
 * build to the agent's directory layout, and the agent's file ships inside a
 * container image the app never has on disk. So the map is declared twice and a
 * mirror guard asserts the two agree — the same mechanism the event vocabulary
 * and the block-type set already use, rather than a third one invented here.
 *
 * ## Which half resolves which prefix
 *
 * `doc.` and `chart.` ids are resolved by the **agent**, when it compiles a
 * document. `ui.` ids are resolved **here**, when the app presents a stored run.
 * Both halves nevertheless declare **every** id, because the two id sets have to
 * be equal for the guard to be able to compare them at all — and because the app
 * has to present an archived run's fixed copy in that run's pinned language,
 * which means it needs the same declaration the agent rendered from.
 *
 * ## No fallback, here either
 *
 * {@link messageText} returns `undefined` for an id with no value in the
 * requested language rather than substituting the other language's. An English
 * string in an Indonesian interface is indistinguishable from a deliberate
 * choice once a consultant is looking at it, which is the whole of criterion
 * 15.5. The agent's half raises `RENDER_FAILED` for the same reason; the app
 * cannot fail a page render over a label, so it surfaces the absence instead.
 */

// --- BEGIN MESSAGE CATALOG (mirrored in agent/src/reporting_agent/messages/catalog.v1.json) ---
export const MESSAGE_CATALOG = {
  "chart.axis.resource": {
    en: "Resource",
    id: "Sumber daya",
  },
  "chart.axis.time": {
    en: "Time",
    id: "Waktu",
  },
  "chart.axis.value": {
    en: "Value",
    id: "Nilai",
  },
  "chart.label.no_data": {
    en: "No data",
    id: "Tidak ada data",
  },
  "chart.legend.other": {
    en: "Other",
    id: "Lainnya",
  },
  "chart.title.distribution_of": {
    en: "Distribution of",
    id: "Distribusi",
  },
  "chart.title.over_time": {
    en: "over time",
    id: "sepanjang waktu",
  },
  "doc.chart.title.for_resource": {
    en: "{resource} — {title}",
    id: "{resource} — {title}",
  },
  "doc.chart.title.over_time": {
    en: "{metrics} over time",
    id: "{metrics} dari waktu ke waktu",
  },
  "doc.chart.title.historical": {
    en: "Historical trend: {metric} ({statistic})",
    id: "Tren historis: {metric} ({statistic})",
  },
  "doc.chart.title.distribution": {
    en: "Distribution of {metric}",
    id: "Distribusi {metric}",
  },
  "doc.chart.empty": {
    en: "This chart carries no plotted values",
    id: "Bagan ini tidak memuat nilai yang diplot",
  },
  "doc.chart.other_series": {
    en: "Other ({count} series)",
    id: "Lainnya ({count} seri)",
  },
  "doc.basis.capacity": {
    en: "capacity",
    id: "kapasitas",
  },
  "doc.basis.highest_observed": {
    en: "highest observed",
    id: "tertinggi teramati",
  },
  "doc.basis.lowest_observed": {
    en: "lowest observed",
    id: "terendah teramati",
  },
  "doc.agent.record.title": {
    en: "Written by the agent",
    id: "Ditulis oleh agen",
  },
  "doc.agent.record.body": {
    en: "Paragraphs the agent wrote appear in: {sections}. Each was written from the figures of the blocks beside it, and checked: it quotes no number the report does not print.",
    id: "Paragraf yang ditulis agen terdapat di: {sections}. Masing-masing ditulis dari angka pada blok di sampingnya, lalu diperiksa: tidak mengutip angka yang tidak dicetak laporan ini.",
  },
  "doc.chart.series.average": {
    en: "Average",
    id: "Rata-rata",
  },
  "doc.chart.series.peak": {
    en: "Peak",
    id: "Puncak",
  },
  "doc.chart.threshold": {
    en: "Threshold",
    id: "Ambang batas",
  },
  "doc.chart.legend.bullet": {
    en: "Dark = average · light = P95 (est.) · tick = peak · orange = {threshold}% line",
    id: "Gelap = rata-rata · terang = P95 (perkiraan) · garis tegak = puncak · oranye = garis {threshold}%",
  },
  "doc.chart.legend.week": {
    en: "One column per hour, 00:00 to 23:00 · darker = busier",
    id: "Satu kolom per jam, 00:00 sampai 23:00 · lebih gelap = lebih sibuk",
  },
  "doc.chart.threshold_at": {
    en: "{threshold}% threshold",
    id: "Ambang batas {threshold}%",
  },
  "doc.chart.title.avg_vs_peak": {
    en: "{metric}: average and peak by resource",
    id: "{metric}: rata-rata dan puncak per sumber daya",
  },
  "doc.chart.series.p95": {
    en: "P95 (est.)",
    id: "P95 (perkiraan)",
  },
  "doc.chart.title.bar_list": {
    en: "{metric} by resource",
    id: "{metric} per sumber daya",
  },
  "doc.chart.title.bullet": {
    en: "{metric}: average, estimated P95 and peak by resource",
    id: "{metric}: rata-rata, perkiraan P95 dan puncak per sumber daya",
  },
  "doc.chart.title.fleet_mix": {
    en: "Fleet mix",
    id: "Komposisi armada",
  },
  "doc.chart.title.multiples": {
    en: "{metrics} by resource, day by day",
    id: "{metrics} per sumber daya, hari demi hari",
  },
  "doc.chart.title.annotated": {
    en: "{metrics} against the threshold, with incidents",
    id: "{metrics} terhadap ambang batas, dengan insiden",
  },
  "doc.chart.title.week": {
    en: "{metric} by hour and weekday",
    id: "{metric} per jam dan hari",
  },
  "doc.chart.note.week": {
    en: "Every running resource of this type the report collected, by hour of the day in the report's time zone, across the period. A darker cell is busier.",
    id: "Setiap sumber daya bertipe ini yang berjalan dan dikumpulkan laporan, per jam dalam zona waktu laporan, sepanjang periode. Sel yang lebih gelap lebih sibuk.",
  },
  "doc.backup.days": {
    en: "Each day, {start} to {end}",
    id: "Setiap hari, {start} sampai {end}",
  },
  "doc.backup.recovery_points": {
    en: "Recovery points",
    id: "Titik pemulihan",
  },
  "doc.backup.legend": {
    en: "● a complete recovery point that day, ◐ only a partial one, ○ none. A blank row is a resource AWS Backup does not protect.",
    id: "● titik pemulihan lengkap pada hari itu, ◐ hanya sebagian, ○ tidak ada. Baris kosong adalah sumber daya yang tidak dilindungi AWS Backup.",
  },
  "doc.weekday.mon": {
    en: "Mon",
    id: "Sen",
  },
  "doc.weekday.tue": {
    en: "Tue",
    id: "Sel",
  },
  "doc.weekday.wed": {
    en: "Wed",
    id: "Rab",
  },
  "doc.weekday.thu": {
    en: "Thu",
    id: "Kam",
  },
  "doc.weekday.fri": {
    en: "Fri",
    id: "Jum",
  },
  "doc.weekday.sat": {
    en: "Sat",
    id: "Sab",
  },
  "doc.weekday.sun": {
    en: "Sun",
    id: "Min",
  },
  "doc.chart.note.fleet_mix": {
    en: "Counts every machine or database of these types the report collected: running ones by size family, then stopped ones.",
    id: "Menghitung setiap mesin atau basis data dengan tipe ini yang dikumpulkan laporan: yang berjalan menurut keluarga ukurannya, lalu yang berhenti.",
  },
  "doc.mix.general": {
    en: "General purpose",
    id: "Serbaguna",
  },
  "doc.mix.compute": {
    en: "Compute optimized",
    id: "Optimasi komputasi",
  },
  "doc.mix.memory": {
    en: "Memory optimized",
    id: "Optimasi memori",
  },
  "doc.mix.burstable": {
    en: "Burstable",
    id: "Dapat melonjak",
  },
  "doc.mix.storage": {
    en: "Storage optimized",
    id: "Optimasi penyimpanan",
  },
  "doc.mix.accelerated": {
    en: "Accelerated",
    id: "Terakselerasi",
  },
  "doc.mix.other": {
    en: "Other sizes",
    id: "Ukuran lain",
  },
  "doc.mix.stopped": {
    en: "Stopped",
    id: "Berhenti",
  },
  "doc.mix.deallocated": {
    en: "Deallocated",
    id: "Dealokasi",
  },
  "doc.mix.type.ec2": {
    en: "EC2 instances",
    id: "Instans EC2",
  },
  "doc.mix.type.rds": {
    en: "RDS databases",
    id: "Basis data RDS",
  },
  "doc.mix.type.vm": {
    en: "Virtual machines",
    id: "Mesin virtual",
  },
  "doc.mix.type.other": {
    en: "Machines",
    id: "Mesin",
  },
  "doc.tiles.no_earlier_report": {
    en: "No earlier report",
    id: "Belum ada laporan sebelumnya",
  },
  "doc.metric.friendly": {
    en: "{statistic} {metric}",
    id: "{metric} {statistic}",
  },
  "doc.metric.cpu": {
    en: "CPU",
    id: "CPU",
  },
  "doc.metric.memory": {
    en: "memory",
    id: "memori",
  },
  "doc.metric.free_memory": {
    en: "free memory",
    id: "memori bebas",
  },
  "doc.metric.network_in": {
    en: "network in",
    id: "jaringan masuk",
  },
  "doc.metric.network_out": {
    en: "network out",
    id: "jaringan keluar",
  },
  "doc.metric.read_iops": {
    en: "read IOPS",
    id: "IOPS baca",
  },
  "doc.metric.write_iops": {
    en: "write IOPS",
    id: "IOPS tulis",
  },
  "doc.metric.free_storage": {
    en: "free storage",
    id: "penyimpanan bebas",
  },
  "doc.metric.storage": {
    en: "storage",
    id: "penyimpanan",
  },
  "doc.metric.dtu": {
    en: "DTU",
    id: "DTU",
  },
  "doc.metric.disk_read": {
    en: "disk read",
    id: "baca disk",
  },
  "doc.metric.disk_write": {
    en: "disk write",
    id: "tulis disk",
  },
  "doc.metric.availability": {
    en: "availability",
    id: "ketersediaan",
  },
  "doc.statistic.max": {
    en: "peak",
    id: "puncak",
  },
  "doc.statistic.avg": {
    en: "average",
    id: "rata-rata",
  },
  "doc.statistic.min": {
    en: "lowest",
    id: "terendah",
  },
  "doc.statistic.sum": {
    en: "total",
    id: "total",
  },
  "doc.chart.title.tiles": {
    en: "Key figures",
    id: "Angka utama",
  },
  "doc.tiles.vs_previous": {
    en: "change since the previous report",
    id: "perubahan sejak laporan sebelumnya",
  },
  "doc.tiles.points": {
    en: "pts",
    id: "poin",
  },
  "doc.comparison.caption": {
    en: "{metric} ({statistic}) against the previous verified report",
    id: "{metric} ({statistic}) dibandingkan dengan laporan terverifikasi sebelumnya",
  },
  "doc.comparison.direction.higher": {
    en: "Higher",
    id: "Lebih tinggi",
  },
  "doc.comparison.direction.lower": {
    en: "Lower",
    id: "Lebih rendah",
  },
  "doc.comparison.direction.none": {
    en: "No earlier report",
    id: "Belum ada laporan sebelumnya",
  },
  "doc.comparison.direction.same": {
    en: "Same",
    id: "Sama",
  },
  "doc.table.direction": {
    en: "Direction",
    id: "Arah",
  },
  "doc.table.previous_report": {
    en: "Previous report",
    id: "Laporan sebelumnya",
  },
  "doc.basis.observed": {
    en: "observed",
    id: "teramati",
  },
  "doc.fidelity.baseline": {
    en: "baseline",
    id: "dasar",
  },
  "doc.fidelity.baseline_meaning": {
    en: "Platform metrics only, with no agent installed in the guest. Averages, minima and maxima are exact. Percentiles are estimated and labelled as such wherever they appear, and per-volume disk free space and guest-observed memory are not available.",
    id: "Hanya metrik platform, tanpa agen yang terpasang di dalam guest. Rata-rata, minimum dan maksimum bersifat eksak. Persentil merupakan estimasi dan diberi label demikian di setiap kemunculannya, serta ruang disk bebas per volume dan memori yang teramati dari dalam guest tidak tersedia.",
  },
  "doc.fidelity.enhanced": {
    en: "enhanced",
    id: "diperluas",
  },
  "doc.fidelity.enhanced_meaning": {
    en: "The customer opted into the Azure Monitor Agent and a Data Collection Rule, so percentiles are computed from the individual samples the guest shipped, and per-volume disk free space and guest-observed memory are available.",
    id: "Pelanggan memilih memasang Azure Monitor Agent beserta Data Collection Rule, sehingga persentil dihitung dari masing-masing sampel yang dikirim guest, dan ruang disk bebas per volume serta memori yang teramati dari dalam guest tersedia.",
  },
  "doc.fidelity.tier_unknown": {
    en: "a tier this report does not describe; treat its figures with the caveats its collection method implies.",
    id: "tingkat yang tidak dijelaskan laporan ini; perlakukan angkanya dengan peringatan yang tersirat dari metode pengumpulannya.",
  },
  "doc.front_matter.catalog_version": {
    en: "Catalog version",
    id: "Versi katalog",
  },
  "doc.front_matter.document_title": {
    en: "Document Title",
    id: "Judul Dokumen",
  },
  "doc.front_matter.customer_name": {
    en: "Customer Name",
    id: "Nama Pelanggan",
  },
  "doc.front_matter.title": {
    en: "Title",
    id: "Judul",
  },
  "doc.front_matter.customer": {
    en: "Customer",
    id: "Pelanggan",
  },
  "doc.front_matter.period": {
    en: "Period",
    id: "Periode",
  },
  "doc.front_matter.revision_version": {
    en: "Version",
    id: "Versi",
  },
  "doc.front_matter.revision_issue_date": {
    en: "Published date",
    id: "Tanggal penerbitan",
  },
  "doc.front_matter.revision_pages_changed": {
    en: "Pages Changed",
    id: "Halaman Berubah",
  },
  "doc.front_matter.verification_note": {
    en: "Confidential. Every figure in this document is verified against snapshot {snapshot} and can be traced back to the response that produced it.",
    id: "Rahasia. Setiap angka dalam dokumen ini diverifikasi terhadap snapshot {snapshot} dan dapat ditelusuri kembali ke respons yang menghasilkannya.",
  },
  "doc.front_matter.document_control": {
    en: "Document control",
    id: "Kendali dokumen",
  },
  "doc.front_matter.generated_at": {
    en: "Generated at",
    id: "Dibuat pada",
  },
  "doc.front_matter.prepared_by": {
    en: "Prepared by",
    id: "Disiapkan oleh",
  },
  "doc.front_matter.prepared_for": {
    en: "Prepared for",
    id: "Disiapkan untuk",
  },
  "doc.front_matter.reporting_period": {
    en: "Reporting period",
    id: "Periode pelaporan",
  },
  "doc.front_matter.run_id": {
    en: "Run id",
    id: "ID proses",
  },
  "doc.front_matter.subscription": {
    en: "Subscription",
    id: "Langganan",
  },
  "doc.front_matter.template_version": {
    en: "Report profile version",
    id: "Versi profil laporan",
  },
  "doc.front_matter.timezone": {
    en: "Timezone",
    id: "Zona waktu",
  },
  "doc.front_matter.toc_heading": {
    en: "Contents",
    id: "Isi",
  },
  "doc.front_matter.document_name": {
    en: "Document name",
    id: "Nama dokumen",
  },
  "doc.front_matter.document_number": {
    en: "Document number",
    id: "Nomor dokumen",
  },
  "doc.front_matter.confidentiality": {
    en: "Confidentiality notice",
    id: "Pemberitahuan kerahasiaan",
  },
  "doc.front_matter.distribution": {
    en: "Distribution",
    id: "Distribusi",
  },
  "doc.front_matter.distribution_recipient": {
    en: "Recipient",
    id: "Penerima",
  },
  "doc.front_matter.distribution_company": {
    en: "Company",
    id: "Perusahaan",
  },
  "doc.front_matter.distribution_note": {
    en: "Note",
    id: "Catatan",
  },
  "doc.front_matter.revision": {
    en: "Revision",
    id: "Revisi",
  },
  "doc.front_matter.revision_author": {
    en: "Issued by",
    id: "Diterbitkan oleh",
  },
  "doc.front_matter.revision_note": {
    en: "Note",
    id: "Keterangan",
  },
  "doc.front_matter.revision_history": {
    en: "Revision history",
    id: "Riwayat revisi",
  },
  "doc.front_matter.approver_role": {
    en: "Role",
    id: "Peran",
  },
  "doc.front_matter.approver_company": {
    en: "Company",
    id: "Perusahaan",
  },
  "doc.front_matter.approver_name": {
    en: "Name",
    id: "Nama",
  },
  "doc.front_matter.approver_signature": {
    en: "Signature",
    id: "Tanda tangan",
  },
  "doc.front_matter.role.author": {
    en: "Author",
    id: "Penulis",
  },
  "doc.front_matter.role.reviewer": {
    en: "Quality Control",
    id: "Kontrol Kualitas",
  },
  "doc.front_matter.role.approver": {
    en: "Reviewed By",
    id: "Diperiksa Oleh",
  },
  "doc.front_matter.role.recipient": {
    en: "Customer",
    id: "Pelanggan",
  },
  "doc.gap.advisor_not_available": {
    en: "Azure Advisor has no recommendation on record for this resource.",
    id: "Azure Advisor tidak memiliki rekomendasi tercatat untuk sumber daya ini.",
  },
  "doc.gap.archive_write_failed": {
    en: "A raw response could not be archived, so this run cannot be replayed in full.",
    id: "Sebuah respons mentah gagal diarsipkan, sehingga proses ini tidak dapat diputar ulang secara utuh.",
  },
  "doc.gap.backup_not_configured": {
    en: "No backup is configured for this resource, so there is no last-backup status and no restore point to report.",
    id: "Tidak ada pencadangan yang dikonfigurasi untuk sumber daya ini, sehingga tidak ada status pencadangan terakhir maupun titik pemulihan yang dapat dilaporkan.",
  },
  "doc.gap.catalog_entry_invalid": {
    en: "A catalog entry failed validation and was skipped; no statistic was emitted for it.",
    id: "Sebuah entri katalog gagal validasi dan dilewati; tidak ada statistik yang dihasilkan untuknya.",
  },
  "doc.gap.deallocated": {
    en: "The machine was stopped (deallocated, on Azure), so it emitted no metric for this period. A stopped machine is expected to report nothing.",
    id: "Mesin dalam keadaan berhenti (deallocated, di Azure), sehingga tidak mengirim metrik untuk periode ini. Mesin yang dimatikan memang tidak melaporkan apa pun.",
  },
  "doc.gap.definitions_unavailable": {
    en: "The metric definitions for this resource type and region could not be read.",
    id: "Definisi metrik untuk tipe sumber daya dan wilayah ini tidak dapat dibaca.",
  },
  "doc.gap.duplicate_inventory_row": {
    en: "The inventory returned this resource more than once; the first row was used.",
    id: "Inventaris mengembalikan sumber daya ini lebih dari sekali; baris pertama yang digunakan.",
  },
  "doc.gap.fact_unavailable": {
    en: "A request for this fact failed or was rejected, so the fact could not be read. This is distinct from a source that answered and reported nothing configured.",
    id: "Permintaan untuk fakta ini gagal atau ditolak, sehingga fakta tersebut tidak dapat dibaca. Ini berbeda dari sumber yang menjawab dan melaporkan bahwa tidak ada yang dikonfigurasi.",
  },
  "doc.gap.instance_name_collapsed": {
    en: "The guest agent reported one combined instance instead of per-volume rows, so no volume can be named.",
    id: "Agen guest melaporkan satu instans gabungan alih-alih baris per volume, sehingga tidak ada volume yang dapat disebutkan.",
  },
  "doc.gap.interval_counts_missing": {
    en: "An interval omitted the total or the sample count it was asked for, so it was excluded from the average.",
    id: "Sebuah interval tidak menyertakan total atau jumlah sampel yang diminta, sehingga dikecualikan dari rata-rata.",
  },
  "doc.gap.interval_malformed": {
    en: "An interval carried a value that is not a decimal, so it was excluded rather than coerced.",
    id: "Sebuah interval memuat nilai yang bukan desimal, sehingga dikecualikan alih-alih dipaksakan.",
  },
  "doc.gap.metric_error": {
    en: "Azure reported an error for this metric on this resource.",
    id: "Azure melaporkan galat untuk metrik ini pada sumber daya ini.",
  },
  "doc.gap.metric_not_emitted": {
    en: "Azure does not emit this metric for this resource's SKU.",
    id: "Azure tidak mengirimkan metrik ini untuk SKU sumber daya ini.",
  },
  "doc.gap.metric_not_selected": {
    en: "This resource's type was in scope but no metric was requested for it.",
    id: "Tipe sumber daya ini berada dalam cakupan namun tidak ada metrik yang diminta untuknya.",
  },
  "doc.gap.no_reservations": {
    en: "No reservation covers this resource, so there is no term and no expiry to report.",
    id: "Tidak ada reservasi yang mencakup sumber daya ini, sehingga tidak ada jangka waktu maupun tanggal berakhir yang dapat dilaporkan.",
  },
  "doc.gap.no_samples": {
    en: "No sample was folded for this metric on this resource in this period.",
    id: "Tidak ada sampel yang terhimpun untuk metrik ini pada sumber daya ini di periode ini.",
  },
  "doc.gap.optimizer_not_available": {
    en: "AWS Compute Optimizer has no finding on record for this resource: it is not enabled for the account, or has not analysed the resource yet.",
    id: "AWS Compute Optimizer tidak memiliki temuan tercatat untuk sumber daya ini: layanan ini belum diaktifkan untuk akun tersebut, atau belum menganalisis sumber daya ini.",
  },
  "doc.gap.percentile_unsupported_unit": {
    en: "This metric's unit family selects no sketch, so its average, minimum and maximum were collected without a percentile.",
    id: "Keluarga satuan metrik ini tidak memilih sketsa apa pun, sehingga rata-rata, minimum dan maksimumnya dikumpulkan tanpa persentil.",
  },
  "doc.gap.permission_denied": {
    en: "Reading this resource was refused, so no value was collected for it.",
    id: "Pembacaan sumber daya ini ditolak, sehingga tidak ada nilai yang dikumpulkan untuknya.",
  },
  "doc.gap.power_state_unknown": {
    en: "The resource's power state could not be read, so its silence cannot be attributed to being stopped.",
    id: "Status daya sumber daya ini tidak dapat dibaca, sehingga ketiadaan datanya tidak dapat dianggap karena mesin dimatikan.",
  },
  "doc.gap.region_unreachable": {
    en: "This location answered through neither the batch endpoint nor the per-resource fallback.",
    id: "Lokasi ini tidak menjawab baik melalui endpoint batch maupun jalur cadangan per sumber daya.",
  },
  "doc.gap.replication_not_enabled": {
    en: "Site Recovery is not enabled for this resource, so there is no replication health to report.",
    id: "Site Recovery tidak diaktifkan untuk sumber daya ini, sehingga tidak ada kesehatan replikasi yang dapat dilaporkan.",
  },
  "doc.gap.resource_absent_from_response": {
    en: "This resource was requested in a batch and was absent from the response.",
    id: "Sumber daya ini diminta dalam satu batch namun tidak ada dalam respons.",
  },
  "doc.gap.response_too_large": {
    en: "A single-resource, single-metric request still answered too large, so no value is recorded for it.",
    id: "Permintaan satu sumber daya dan satu metrik tetap menghasilkan respons terlalu besar, sehingga tidak ada nilai yang dicatat.",
  },
  "doc.gap.sku_capability_missing": {
    en: "The SKU listing carried no value for a capability a derived figure needs.",
    id: "Daftar SKU tidak memuat nilai untuk kemampuan yang dibutuhkan sebuah angka turunan.",
  },
  "doc.gap.sku_unknown": {
    en: "This resource's SKU could not be resolved, so no capacity was available for a derived figure.",
    id: "SKU sumber daya ini tidak dapat ditentukan, sehingga tidak ada kapasitas untuk angka turunan.",
  },
  "doc.inventory.account_id": {
    en: "Account ID",
    id: "ID Akun",
  },
  "doc.methodology.estimated_labelled": {
    en: "Estimated statistics in this report are labelled wherever they appear:",
    id: "Statistik hasil estimasi dalam laporan ini diberi label di setiap kemunculannya:",
  },
  "doc.methodology.heading": {
    en: "How these figures were produced",
    id: "Bagaimana angka-angka ini dihasilkan",
  },
  "doc.notice.empty_scope": {
    en: "No resources matched this scope",
    id: "Tidak ada sumber daya yang cocok dengan cakupan ini",
  },
  "doc.notice.no_facts": {
    en: "None of these facts were collected for the resources in this table: {keys}. Each absence is recorded as a gap in the coverage appendix.",
    id: "Tidak satu pun fakta berikut dikumpulkan untuk sumber daya dalam tabel ini: {keys}. Setiap ketidakhadiran dicatat sebagai celah pada lampiran cakupan.",
  },
  "doc.notice.no_data": {
    en: "No values recorded for these resources in this period",
    id: "Tidak ada nilai yang tercatat untuk sumber daya ini pada periode ini",
  },
  "doc.notice.no_gaps": {
    en: "No gaps recorded for this collection",
    id: "Tidak ada celah yang tercatat untuk pengumpulan ini",
  },
  "doc.notice.not_comparable": {
    en: "Not comparable — fidelity tiers differ between runs",
    id: "Tidak dapat dibandingkan — tingkat ketelitian berbeda antar proses",
  },
  "doc.notice.omitted_rows": {
    en: "Not every matched resource is listed above; this table is capped. Resources in the subscription:",
    id: "Tidak semua sumber daya yang cocok tercantum di atas; tabel ini dibatasi. Sumber daya dalam langganan:",
  },
  "doc.preview.notice": {
    en: "Preview — rendered from a stored snapshot. Not a verified deliverable.",
    id: "Pratinjau — dirender dari snapshot tersimpan. Bukan dokumen terverifikasi yang dikirimkan.",
  },
  "doc.provenance.archived_responses": {
    en: "Archived raw responses",
    id: "Respons mentah terarsip",
  },
  "doc.provenance.collection_window": {
    en: "Collection window",
    id: "Jendela pengumpulan",
  },
  "doc.provenance.grain": {
    en: "Grain",
    id: "Granularitas",
  },
  "doc.provenance.raw_archive_complete": {
    en: "Raw archive complete",
    id: "Arsip mentah lengkap",
  },
  "doc.provenance.recorded_gaps": {
    en: "Recorded gaps",
    id: "Celah tercatat",
  },
  "doc.provenance.resources": {
    en: "Resources",
    id: "Sumber daya",
  },
  "doc.provenance.resources_in_scope": {
    en: "Resources in scope",
    id: "Sumber daya dalam cakupan",
  },
  "doc.provenance.snapshot_id": {
    en: "Snapshot id",
    id: "ID snapshot",
  },
  "doc.report.default_title": {
    en: "Infrastructure utilization report",
    id: "Laporan utilisasi infrastruktur",
  },
  "doc.section.app_service_and_storage": {
    en: "App Service and Storage",
    id: "App Service dan Penyimpanan",
  },
  "doc.section.aws_account": {
    en: "AWS Account Overview",
    id: "Gambaran Umum Akun AWS",
  },
  "doc.section.azure_subscription": {
    en: "Azure Subscription Overview",
    id: "Gambaran Umum Langganan Azure",
  },
  "doc.section.backup_report": {
    en: "Backup Report",
    id: "Laporan Pencadangan",
  },
  "doc.section.backups": {
    en: "Backups",
    id: "Pencadangan",
  },
  "doc.section.coverage_and_verification": {
    en: "Coverage and Verification",
    id: "Cakupan dan Verifikasi",
  },
  "doc.section.database_utilization": {
    en: "Database Utilization",
    id: "Utilisasi Basis Data",
  },
  "doc.section.ebs_activity": {
    en: "EBS Volume Activity",
    id: "Aktivitas Volume EBS",
  },
  "doc.section.ebs_volumes": {
    en: "EBS Volumes",
    id: "Volume EBS",
  },
  "doc.section.ec2_instances": {
    en: "EC2 Instances",
    id: "Instans EC2",
  },
  "doc.section.ec2_instances.inventory": {
    en: "Inventory",
    id: "Inventaris",
  },
  "doc.section.ec2_instances.network": {
    en: "Network Configuration",
    id: "Konfigurasi Jaringan",
  },
  "doc.section.ec2_utilization": {
    en: "EC2 Instance Utilization",
    id: "Utilisasi Instans EC2",
  },
  "doc.section.elastic_ips": {
    en: "Elastic IP Addresses",
    id: "Alamat Elastic IP",
  },
  "doc.section.fleet_summary": {
    en: "Fleet Summary",
    id: "Ringkasan Armada",
  },
  "doc.section.historical_ec2_utilization": {
    en: "Historical Utilization Trend",
    id: "Tren Utilisasi Historis",
  },
  "doc.section.historical_vm_utilization": {
    en: "Historical Utilization Trend",
    id: "Tren Utilisasi Historis",
  },
  "doc.section.incident_report": {
    en: "Incident Report",
    id: "Laporan Insiden",
  },
  "doc.section.network_security_groups": {
    en: "Network Security Groups",
    id: "Grup Keamanan Jaringan",
  },
  "doc.section.nsg.inbound": {
    en: "Inbound",
    id: "Masuk",
  },
  "doc.section.nsg.no_rules": {
    en: "No rules are defined in this direction, so traffic follows Azure's default security rules.",
    id: "Tidak ada aturan yang ditetapkan pada arah ini, sehingga lalu lintas mengikuti aturan keamanan bawaan Azure.",
  },
  "doc.section.nsg.outbound": {
    en: "Outbound",
    id: "Keluar",
  },
  "doc.section.public_ip_addresses": {
    en: "Public IP Addresses",
    id: "Alamat IP Publik",
  },
  "doc.section.rds_instances": {
    en: "RDS Databases",
    id: "Basis Data RDS",
  },
  "doc.section.rds_utilization": {
    en: "RDS Database Utilization",
    id: "Utilisasi Basis Data RDS",
  },
  "doc.section.recommendations": {
    en: "Recommendations",
    id: "Rekomendasi",
  },
  "doc.section.regions": {
    en: "Regions",
    id: "Wilayah",
  },
  "doc.section.reservations": {
    en: "Reserved Instances",
    id: "Instans Cadangan",
  },
  "doc.section.resource_groups": {
    en: "Resource Groups",
    id: "Grup Sumber Daya",
  },
  "doc.section.postgresql_flexible_inventory": {
    en: "PostgreSQL Flexible Servers",
    id: "Server Fleksibel PostgreSQL",
  },
  "doc.section.housekeeping": {
    en: "Housekeeping",
    id: "Kebersihan Sumber Daya",
  },
  "doc.section.housekeeping.clear": {
    en: "Nothing to tidy up: no stopped machine, unattached disk or idle public address was found.",
    id: "Tidak ada yang perlu dirapikan: tidak ditemukan mesin yang berhenti, disk yang tidak terpasang, atau alamat publik yang menganggur.",
  },
  "doc.section.at_a_glance": {
    en: "At a Glance",
    id: "Sekilas",
  },
  "doc.glance.resources": {
    en: "Resources in scope",
    id: "Sumber daya dalam cakupan",
  },
  "doc.glance.housekeeping": {
    en: "Resources to tidy up",
    id: "Sumber daya yang perlu dirapikan",
  },
  "doc.glance.no_backup": {
    en: "Resources without a backup",
    id: "Sumber daya tanpa cadangan",
  },
  "doc.glance.stopped": {
    en: "Stopped machines",
    id: "Mesin yang berhenti",
  },
  "doc.glance.decisions": {
    en: "Decisions for you",
    id: "Keputusan untuk Anda",
  },
  "doc.glance.decision.housekeeping": {
    en: "Review the resources listed under Housekeeping. Stopped machines, unattached disks and idle public addresses still cost money.",
    id: "Tinjau sumber daya di bagian Kebersihan Sumber Daya. Mesin yang berhenti, disk yang tidak terpasang, dan alamat publik yang menganggur tetap dikenai biaya.",
  },
  "doc.glance.decision.backup": {
    en: "Decide which of the resources without a backup need one. The backup section lists each of them.",
    id: "Tentukan sumber daya tanpa cadangan mana yang membutuhkannya. Bagian cadangan mencantumkan masing-masing.",
  },
  "doc.glance.decision.rightsizing": {
    en: "Review the rightsizing recommendations before next month's bill.",
    id: "Tinjau rekomendasi penyesuaian ukuran sebelum tagihan bulan depan.",
  },
  "doc.glance.decision.optimizer": {
    en: "Enroll AWS Compute Optimizer so next month's report can recommend instance sizes.",
    id: "Aktifkan AWS Compute Optimizer agar laporan bulan depan dapat merekomendasikan ukuran instans.",
  },
  "doc.glance.decision.none": {
    en: "Nothing needs a decision this month.",
    id: "Tidak ada yang memerlukan keputusan bulan ini.",
  },
  "doc.section.ownership_glance": {
    en: "Ownership at a Glance",
    id: "Sekilas Kepemilikan",
  },
  "doc.section.idle_resources": {
    en: "Idle and Low-Use Resources",
    id: "Sumber Daya Menganggur dan Jarang Dipakai",
  },
  "doc.section.idle_resources.clear": {
    en: "Nothing idle: every instance, database, volume and address measured this period was in use.",
    id: "Tidak ada yang menganggur: setiap instans, basis data, volume, dan alamat yang diukur pada periode ini sedang dipakai.",
  },
  "doc.section.new_resources": {
    en: "Created This Period",
    id: "Dibuat pada Periode Ini",
  },
  "doc.section.new_resources.none": {
    en: "No resource was created in this period.",
    id: "Tidak ada sumber daya yang dibuat pada periode ini.",
  },
  "doc.section.creators": {
    en: "Who Created What",
    id: "Siapa Membuat Apa",
  },
  "doc.section.ownership_register": {
    en: "Ownership Register",
    id: "Daftar Kepemilikan",
  },
  "doc.glance.ownership.owned": {
    en: "Resources tracked",
    id: "Sumber daya yang dipantau",
  },
  "doc.glance.ownership.new": {
    en: "Created this period",
    id: "Dibuat pada periode ini",
  },
  "doc.glance.ownership.idle": {
    en: "Idle",
    id: "Menganggur",
  },
  "doc.glance.ownership.low_use": {
    en: "Low use",
    id: "Jarang dipakai",
  },
  "doc.glance.ownership.stopped": {
    en: "Stopped",
    id: "Berhenti",
  },
  "doc.glance.ownership.unknown_creator": {
    en: "Creator unknown",
    id: "Pembuat tidak diketahui",
  },
  "doc.glance.ownership.idle_cost": {
    en: "Idle resources, estimated monthly cost",
    id: "Sumber daya menganggur, perkiraan biaya bulanan",
  },
  "doc.glance.ownership.decision.idle": {
    en: "Review the idle resources with the people who created them, and stop or delete what nobody needs, starting with the most expensive.",
    id: "Tinjau sumber daya yang menganggur bersama pembuatnya, lalu hentikan atau hapus yang tidak diperlukan, dimulai dari yang paling mahal.",
  },
  "doc.glance.ownership.decision.deleted": {
    en: "Some resources were created by an IAM user or role that no longer exists. Give each of them a new owner.",
    id: "Beberapa sumber daya dibuat oleh pengguna atau peran IAM yang sudah tidak ada. Tetapkan pemilik baru untuk masing-masing.",
  },
  "doc.glance.ownership.decision.unknown": {
    en: "Some resources have no known creator. Add an Owner tag to each, so the next report can name who is responsible.",
    id: "Beberapa sumber daya tidak diketahui pembuatnya. Tambahkan tag Owner pada masing-masing agar laporan berikutnya dapat menyebut penanggung jawabnya.",
  },
  "doc.glance.ownership.decision.new": {
    en: "Check that every resource created this period was expected.",
    id: "Periksa bahwa setiap sumber daya yang dibuat pada periode ini memang direncanakan.",
  },
  "doc.glance.ownership.decision.none": {
    en: "Nothing needs a decision this period.",
    id: "Tidak ada yang memerlukan keputusan pada periode ini.",
  },
  "doc.glance.ownership.rules_title": {
    en: "How this report decides",
    id: "Cara laporan ini menilai",
  },
  "doc.glance.ownership.rules": {
    en: "Creators come from CloudTrail, which keeps 90 days of history; older resources take their creator from an Owner or CreatedBy tag where one exists. An instance is idle when its CPU p95 stays under 5% and it moves under 5 MB a day, and low use under 20%. A database is idle under 5% CPU with almost no reads. A volume or address is idle when it is attached to nothing or only to a stopped instance. Costs are estimates at the AWS on-demand list price, in USD, before any discount or savings plan.",
    id: "Pembuat diambil dari CloudTrail, yang menyimpan riwayat 90 hari; sumber daya yang lebih lama memakai tag Owner atau CreatedBy bila ada. Instans dianggap menganggur bila CPU p95 di bawah 5% dan lalu lintasnya di bawah 5 MB per hari, dan jarang dipakai bila di bawah 20%. Basis data dianggap menganggur bila CPU di bawah 5% dan hampir tanpa pembacaan. Volume atau alamat dianggap menganggur bila tidak terpasang ke apa pun atau hanya ke instans yang berhenti. Biaya adalah perkiraan dengan harga daftar on-demand AWS, dalam USD, sebelum diskon atau savings plan.",
  },
  "doc.table.observed_between": {
    en: "The values in this table were observed between {first} and {last}.",
    id: "Nilai dalam tabel ini diamati antara {first} dan {last}.",
  },
  "doc.inventory.creator": {
    en: "Created by",
    id: "Dibuat oleh",
  },
  "doc.inventory.creator_type": {
    en: "Creator type",
    id: "Jenis pembuat",
  },
  "doc.inventory.creator_status": {
    en: "Creator status",
    id: "Status pembuat",
  },
  "doc.inventory.attention": {
    en: "Need attention",
    id: "Perlu perhatian",
  },
  "doc.inventory.est_monthly_usd": {
    en: "Est. monthly USD",
    id: "Perkiraan USD per bulan",
  },
  "doc.glance.ownership.kicker": {
    en: "Weekly ownership report",
    id: "Laporan kepemilikan mingguan",
  },
  "doc.glance.ownership.when.week": {
    en: "this week",
    id: "minggu ini",
  },
  "doc.glance.ownership.when.period": {
    en: "this period",
    id: "pada periode ini",
  },
  "doc.glance.ownership.headline.none": {
    en: "Nothing looks idle {when}.",
    id: "Tidak ada yang tampak menganggur {when}.",
  },
  "doc.glance.ownership.headline.one": {
    en: "{idle} resource looks idle {when}.",
    id: "{idle} sumber daya tampak menganggur {when}.",
  },
  "doc.glance.ownership.headline.many": {
    en: "{idle} resources look idle {when}.",
    id: "{idle} sumber daya tampak menganggur {when}.",
  },
  "doc.glance.ownership.joined": {
    en: "{first} {second}",
    id: "{first} {second}",
  },
  "doc.glance.ownership.unowned.none": {
    en: "Each one has a creator who is still here.",
    id: "Semuanya punya pembuat yang masih ada.",
  },
  "doc.glance.ownership.unowned.it": {
    en: "It belongs to someone who left, or to nobody.",
    id: "Sumber daya itu milik orang yang sudah pergi, atau tanpa pemilik.",
  },
  "doc.glance.ownership.unowned.all": {
    en: "All of them belong to someone who left, or to nobody.",
    id: "Semuanya milik orang yang sudah pergi, atau tanpa pemilik.",
  },
  "doc.glance.ownership.unowned.some": {
    en: "{unowned} of them belong to someone who left, or to nobody.",
    id: "{unowned} di antaranya milik orang yang sudah pergi, atau tanpa pemilik.",
  },
  "doc.glance.ownership.lead": {
    en: "Resources in {regions}, each traced to the IAM identity that created it and checked against its CloudWatch activity {when}.",
    id: "Sumber daya di {regions}, masing-masing ditelusuri ke identitas IAM pembuatnya dan diperiksa terhadap aktivitas CloudWatch-nya {when}.",
  },
  "doc.glance.ownership.tile.owned": {
    en: "Live resources",
    id: "Sumber daya aktif",
  },
  "doc.glance.ownership.tile.known": {
    en: "With a known creator",
    id: "Dengan pembuat yang diketahui",
  },
  "doc.glance.ownership.tile.idle": {
    en: "Idle {when}",
    id: "Menganggur {when}",
  },
  "doc.glance.ownership.tile.idle_cost": {
    en: "Idle spend per month, estimated",
    id: "Biaya menganggur per bulan, perkiraan",
  },
  "doc.glance.ownership.use_title": {
    en: "Is it still used?",
    id: "Apakah masih dipakai?",
  },
  "doc.glance.ownership.source_title": {
    en: "How we know who created it",
    id: "Dari mana pembuatnya diketahui",
  },
  "doc.glance.ownership.segment": {
    en: "Group",
    id: "Kelompok",
  },
  "doc.glance.ownership.use.active": {
    en: "Active",
    id: "Aktif",
  },
  "doc.glance.ownership.use.in_use": {
    en: "In use",
    id: "Terpakai",
  },
  "doc.glance.ownership.source.cloudtrail": {
    en: "CloudTrail create event",
    id: "Peristiwa pembuatan di CloudTrail",
  },
  "doc.glance.ownership.source.tag": {
    en: "Owner or CreatedBy tag",
    id: "Tag Owner atau CreatedBy",
  },
  "doc.glance.ownership.source.unknown": {
    en: "Unknown",
    id: "Tidak diketahui",
  },
  "doc.glance.ownership.decide.week": {
    en: "Decide this week",
    id: "Putuskan minggu ini",
  },
  "doc.glance.ownership.decide.period": {
    en: "Decide this period",
    id: "Putuskan pada periode ini",
  },
  "doc.glance.ownership.decide.what": {
    en: "What",
    id: "Apa",
  },
  "doc.ownership.type.instance": {
    en: "EC2 instance",
    id: "Instans EC2",
  },
  "doc.ownership.type.database": {
    en: "RDS database",
    id: "Basis data RDS",
  },
  "doc.ownership.type.volume": {
    en: "EBS volume",
    id: "Volume EBS",
  },
  "doc.ownership.type.eip": {
    en: "Elastic IP",
    id: "Alamat Elastic IP",
  },
  "doc.ownership.type.vpc": {
    en: "VPC",
    id: "Jaringan VPC",
  },
  "doc.ownership.type.security_group": {
    en: "Security group",
    id: "Grup keamanan",
  },
  "doc.section.action_register": {
    en: "Actions",
    id: "Tindakan",
  },
  "doc.actions.status.new": {
    en: "New",
    id: "Baru",
  },
  "doc.actions.status.open": {
    en: "Open",
    id: "Terbuka",
  },
  "doc.actions.status.accepted": {
    en: "Accepted",
    id: "Disetujui",
  },
  "doc.actions.status.wont_do": {
    en: "Won't do",
    id: "Tidak dikerjakan",
  },
  "doc.actions.status.resolved": {
    en: "Resolved",
    id: "Selesai",
  },
  "doc.actions.status.reopened": {
    en: "Reopened",
    id: "Dibuka kembali",
  },
  "doc.actions.owner.customer": {
    en: "Customer",
    id: "Pelanggan",
  },
  "doc.actions.owner.msp": {
    en: "MSP",
    id: "Penyedia layanan",
  },
  "doc.actions.since.this_report": {
    en: "This report",
    id: "Laporan ini",
  },
  "doc.actions.none": {
    en: "No open actions.",
    id: "Tidak ada tindakan terbuka.",
  },
  "doc.actions.more": {
    en: "…and {count} more in the app.",
    id: "…dan {count} lainnya di aplikasi.",
  },
  "doc.front_matter.verify": {
    en: "Verify this report",
    id: "Verifikasi laporan ini",
  },
  "doc.front_matter.verify_note": {
    en: "Scan the code or open the link to check that this copy is the one that was verified.",
    id: "Pindai kode atau buka tautan untuk memeriksa bahwa salinan ini sama dengan yang telah diverifikasi.",
  },
  "doc.section.rightsizing": {
    en: "Rightsizing Recommendations",
    id: "Rekomendasi Penyesuaian Ukuran",
  },
  "doc.section.security_groups": {
    en: "Security Groups in Use",
    id: "Security Group yang Digunakan",
  },
  "doc.section.security_groups.inbound": {
    en: "Inbound rules",
    id: "Aturan masuk",
  },
  "doc.section.security_groups.no_rules": {
    en: "No rules in this direction, so this group allows no traffic this way.",
    id: "Tidak ada aturan pada arah ini, sehingga grup ini tidak mengizinkan lalu lintas ke arah ini.",
  },
  "doc.section.security_groups.outbound": {
    en: "Outbound rules",
    id: "Aturan keluar",
  },
  "doc.section.virtual_machines": {
    en: "Virtual Machines",
    id: "Mesin Virtual",
  },
  "doc.section.virtual_machines.disks": {
    en: "Disks",
    id: "Disk",
  },
  "doc.section.virtual_machines.inventory": {
    en: "Inventory",
    id: "Inventaris",
  },
  "doc.section.virtual_machines.network": {
    en: "Network Configuration",
    id: "Konfigurasi Jaringan",
  },
  "doc.section.virtual_network": {
    en: "Virtual Networks",
    id: "Jaringan Virtual",
  },
  "doc.section.vm_utilization": {
    en: "Virtual Machine Utilization",
    id: "Utilisasi Mesin Virtual",
  },
  "doc.section.vpcs": {
    en: "VPCs and Subnets",
    id: "VPC dan Subnet",
  },
  "doc.summary.avg": {
    en: "Average",
    id: "Rata-rata",
  },
  "doc.summary.p95": {
    en: "P95 (est.)",
    id: "P95 (perkiraan)",
  },
  "doc.summary.max": {
    en: "Peak",
    id: "Puncak",
  },
  "doc.summary.peak_at": {
    en: "Peak at",
    id: "Puncak pada",
  },
  "doc.summary.min": {
    en: "Minimum",
    id: "Terendah",
  },
  "doc.summary.samples": {
    en: "Samples",
    id: "Sampel",
  },
  "doc.inventory.subscription_id": {
    en: "Subscription ID",
    id: "ID Langganan",
  },
  "doc.inventory.total_resources": {
    en: "Total Resources",
    id: "Total Sumber Daya",
  },
  "doc.inventory.resource_groups": {
    en: "Resource Groups",
    id: "Grup Sumber Daya",
  },
  "doc.inventory.regions": {
    en: "Regions",
    id: "Wilayah",
  },
  "doc.inventory.name": {
    en: "Name",
    id: "Nama",
  },
  "doc.inventory.region": {
    en: "Region",
    id: "Wilayah",
  },
  "doc.inventory.resources": {
    en: "Resources",
    id: "Sumber Daya",
  },
  "doc.table.basis": {
    en: "Basis",
    id: "Dasar",
  },
  "doc.table.change": {
    en: "Change",
    id: "Perubahan",
  },
  "doc.table.count": {
    en: "Count",
    id: "Jumlah",
  },
  "doc.table.attr.resource_group": {
    en: "Resource group",
    id: "Grup sumber daya",
  },
  "doc.table.attr.resource_type": {
    en: "Resource type",
    id: "Jenis sumber daya",
  },
  "doc.table.attr.location": {
    en: "Location",
    id: "Lokasi",
  },
  "doc.table.attr.sku_name": {
    en: "SKU",
    id: "SKU",
  },
  "doc.table.attr.power_state": {
    en: "Power state",
    id: "Status daya",
  },
  "doc.drift.added": {
    en: "{count} resource(s) now match section {section_id} that did not when this profile was last authored: {resource_ids}.",
    id: "{count} sumber daya sekarang cocok dengan bagian {section_id} yang sebelumnya tidak cocok saat profil ini terakhir disusun: {resource_ids}.",
  },
  "doc.drift.removed": {
    en: "{count} resource(s) authored for section {section_id} no longer match: {resource_ids}.",
    id: "{count} sumber daya yang disusun untuk bagian {section_id} tidak lagi cocok: {resource_ids}.",
  },
  "doc.drift.unchanged": {
    en: "Section {section_id} matches exactly the resources authored for it — no drift.",
    id: "Bagian {section_id} cocok persis dengan sumber daya yang disusun untuknya — tidak ada penyimpangan.",
  },
  "doc.table.fidelity": {
    en: "Fidelity",
    id: "Ketelitian",
  },
  "doc.table.field": {
    en: "Field",
    id: "Bidang",
  },
  "doc.table.gap": {
    en: "Gap",
    id: "Celah",
  },
  "doc.table.metric": {
    en: "Metric",
    id: "Metrik",
  },
  "doc.table.note": {
    en: "Note",
    id: "Keterangan",
  },
  "doc.table.observed_at": {
    en: "All values in this table were observed at {instant}.",
    id: "Semua nilai dalam tabel ini diamati pada {instant}.",
  },
  "doc.table.notice": {
    en: "Notice",
    id: "Catatan",
  },
  "doc.table.period": {
    en: "Period",
    id: "Periode",
  },
  "doc.table.finding": {
    en: "Finding",
    id: "Temuan",
  },
  "doc.table.resource": {
    en: "Resource",
    id: "Sumber daya",
  },
  "doc.table.resources_affected": {
    en: "Resources affected",
    id: "Sumber daya terdampak",
  },
  "doc.table.scope": {
    en: "Scope",
    id: "Cakupan",
  },
  "doc.table.statistic": {
    en: "Statistic",
    id: "Statistik",
  },
  "doc.table.series": {
    en: "Series",
    id: "Seri",
  },
  "doc.table.this_run": {
    en: "This run",
    id: "Proses ini",
  },
  "doc.table.value": {
    en: "Value",
    id: "Nilai",
  },
  "doc.verification.drift_sample": {
    en: "Drift sample",
    id: "Sampel penyimpangan",
  },
  "doc.verification.figures_checked": {
    en: "Figures checked",
    id: "Angka diperiksa",
  },
  "doc.verification.heading": {
    en: "Verification record",
    id: "Catatan verifikasi",
  },
  "doc.verification.replay_status": {
    en: "Replay",
    id: "Pemutaran ulang",
  },
  "doc.verification.snapshot_digest": {
    en: "Snapshot digest",
    id: "Digest snapshot",
  },
  "doc.verification.status_fail": {
    en: "Not verified",
    id: "Tidak terverifikasi",
  },
  "doc.verification.status_pass": {
    en: "Verified",
    id: "Terverifikasi",
  },
  "ui.agent_notes.title_one": {
    en: "One agent paragraph isn’t in this report",
    id: "Satu paragraf agen tidak ada dalam laporan ini",
  },
  "ui.agent_notes.title_many": {
    en: "{count} agent paragraphs aren’t in this report",
    id: "{count} paragraf agen tidak ada dalam laporan ini",
  },
  "ui.agent_notes.body": {
    en: "The report was delivered and verified without them. Each run writes its paragraphs fresh, so the next report tries again.",
    id: "Laporan tetap dikirim dan terverifikasi tanpa paragraf tersebut. Setiap run menulis paragrafnya dari awal, jadi laporan berikutnya akan mencoba lagi.",
  },
  "ui.agent_notes.written": {
    en: "{written} of {total} agent paragraphs were written.",
    id: "{written} dari {total} paragraf agen berhasil ditulis.",
  },
  "ui.agent_notes.note_printed": {
    en: "Your note printed instead.",
    id: "Catatan Anda dicetak sebagai gantinya.",
  },
  "ui.agent_notes.left_out": {
    en: "Left out.",
    id: "Dihilangkan.",
  },
  "ui.agent_notes.untitled_section": {
    en: "A section",
    id: "Sebuah bagian",
  },
  "ui.auth.registration_closed_title": {
    en: "Sign-ups are closed for now",
    id: "Pendaftaran ditutup untuk sementara",
  },
  "ui.auth.registration_closed_body": {
    en: "We are not creating new accounts at the moment. If you already have one, sign in as usual.",
    id: "Saat ini kami tidak membuat akun baru. Jika Anda sudah punya akun, masuk seperti biasa.",
  },
  "ui.auth.registration_closed_action": {
    en: "Go to sign in",
    id: "Ke halaman masuk",
  },
  "ui.auth.signin_registration_closed": {
    en: "New accounts are paused for now.",
    id: "Pembuatan akun baru dihentikan untuk sementara.",
  },
  "ui.download.docx": {
    en: "Download Word",
    id: "Unduh Word",
  },
  "ui.download.pdf": {
    en: "Download PDF",
    id: "Unduh PDF",
  },
  "ui.fidelity.baseline": {
    en: "baseline",
    id: "dasar",
  },
  "ui.fidelity.enhanced": {
    en: "enhanced",
    id: "diperluas",
  },
  "ui.gap_label.advisor_not_available": {
    en: "Advisor unavailable",
    id: "Advisor tidak tersedia",
  },
  "ui.gap_label.archive_write_failed": {
    en: "Archive write failed",
    id: "Penulisan arsip gagal",
  },
  "ui.gap_label.backup_not_configured": {
    en: "Backup not configured",
    id: "Pencadangan belum dikonfigurasi",
  },
  "ui.gap_label.catalog_entry_invalid": {
    en: "Catalogue entry invalid",
    id: "Entri katalog tidak valid",
  },
  "ui.gap_label.deallocated": {
    en: "Machine stopped",
    id: "Mesin dihentikan",
  },
  "ui.gap_label.definitions_unavailable": {
    en: "Metric definitions unavailable",
    id: "Definisi metrik tidak tersedia",
  },
  "ui.gap_label.duplicate_inventory_row": {
    en: "Duplicate inventory row",
    id: "Baris inventaris ganda",
  },
  "ui.gap_label.fact_unavailable": {
    en: "Fact unavailable",
    id: "Fakta tidak tersedia",
  },
  "ui.gap_label.instance_name_collapsed": {
    en: "Instance names collapsed",
    id: "Nama instans digabungkan",
  },
  "ui.gap_label.interval_counts_missing": {
    en: "Interval counts missing",
    id: "Jumlah interval tidak ada",
  },
  "ui.gap_label.interval_malformed": {
    en: "Interval malformed",
    id: "Format interval salah",
  },
  "ui.gap_label.metric_error": {
    en: "Metric returned an error",
    id: "Metrik mengembalikan galat",
  },
  "ui.gap_label.metric_not_emitted": {
    en: "Metric not emitted",
    id: "Metrik tidak dikirim",
  },
  "ui.gap_label.metric_not_selected": {
    en: "No metric selected",
    id: "Tidak ada metrik dipilih",
  },
  "ui.gap_label.no_reservations": {
    en: "No reservations found",
    id: "Tidak ada reservasi ditemukan",
  },
  "ui.gap_label.no_samples": {
    en: "No samples in the window",
    id: "Tidak ada sampel dalam jendela",
  },
  "ui.gap_label.optimizer_not_available": {
    en: "Compute Optimizer unavailable",
    id: "Compute Optimizer tidak tersedia",
  },
  "ui.gap_label.percentile_unsupported_unit": {
    en: "Percentile unsupported for this unit",
    id: "Persentil tidak didukung untuk satuan ini",
  },
  "ui.gap_label.permission_denied": {
    en: "Permission denied",
    id: "Akses ditolak",
  },
  "ui.gap_label.power_state_unknown": {
    en: "Power state unknown",
    id: "Status daya tidak diketahui",
  },
  "ui.gap_label.region_unreachable": {
    en: "Region unreachable",
    id: "Region tidak dapat dijangkau",
  },
  "ui.gap_label.replication_not_enabled": {
    en: "Replication not enabled",
    id: "Replikasi tidak diaktifkan",
  },
  "ui.gap_label.resource_absent_from_response": {
    en: "Resource absent from response",
    id: "Sumber daya tidak ada dalam respons",
  },
  "ui.gap_label.response_too_large": {
    en: "Response too large",
    id: "Respons terlalu besar",
  },
  "ui.gap_label.sku_capability_missing": {
    en: "SKU capability missing",
    id: "Kapabilitas SKU tidak ada",
  },
  "ui.gap_label.sku_unknown": {
    en: "SKU unknown",
    id: "SKU tidak dikenal",
  },
  "ui.gap_list.unrecognized": {
    en: "Unrecognised gap type",
    id: "Jenis celah tidak dikenal",
  },
  "ui.gap_list.collapse": {
    en: "Hide resources",
    id: "Sembunyikan sumber daya",
  },
  "ui.gap_list.empty": {
    en: "No gaps recorded for this run",
    id: "Tidak ada celah tercatat untuk proses ini",
  },
  "ui.gap_list.expand": {
    en: "Show resources",
    id: "Tampilkan sumber daya",
  },
  "ui.gap_list.group_count": {
    en: "affected",
    id: "terdampak",
  },
  "ui.gap_list.summary_heading": {
    en: "What couldn’t be read",
    id: "Yang tidak dapat dibaca",
  },
  "ui.gap_list.summary_description": {
    en: "Recorded, not filled with zeros",
    id: "Dicatat, bukan diisi nol",
  },
  "ui.gap_list.heading": {
    en: "Recorded gaps",
    id: "Celah tercatat",
  },
  "ui.provenance.heading": {
    en: "Provenance",
    id: "Asal data",
  },
  "ui.template.untitled_placeholder": {
    en: "Untitled report profile",
    id: "Profil laporan tanpa nama",
  },
  "ui.verification.failed": {
    en: "Not verified",
    id: "Tidak terverifikasi",
  },
  "ui.verification.figures": {
    en: "figures traced to the snapshot",
    id: "angka terlacak ke snapshot",
  },
  "ui.verification.heading": {
    en: "Verification",
    id: "Verifikasi",
  },
  "ui.verification.not_delivered": {
    en: "This report was not delivered",
    id: "Laporan ini tidak dikirimkan",
  },
  "ui.verification.passed": {
    en: "Verified",
    id: "Terverifikasi",
  },
  "ui.verification.unmatched": {
    en: "Unmatched numerals",
    id: "Angka tidak berpasangan",
  },
  "doc.historical.trend_statement": {
    en: "Historical trend: {count} of {requested} prior periods plotted. {exclusions}",
    id: "Tren historis: {count} dari {requested} periode sebelumnya diplot. {exclusions}",
  },
  "doc.historical.exclusion.status_not_completed": {
    en: "a prior run that did not complete",
    id: "proses sebelumnya yang tidak selesai",
  },
  "doc.historical.exclusion.verification_not_passed": {
    en: "a prior run whose verification did not pass",
    id: "proses sebelumnya yang verifikasinya tidak lulus",
  },
  "doc.historical.exclusion.period_overlapping": {
    en: "a prior period overlapping one already plotted",
    id: "periode sebelumnya yang tumpang tindih dengan yang sudah diplot",
  },
  "doc.historical.exclusion.beyond_lookback": {
    en: "a prior period older than the declared lookback",
    id: "periode sebelumnya yang lebih lama dari rentang yang dideklarasikan",
  },
  "doc.historical.exclusion.metric_absent_in_snapshot": {
    en: "a prior run whose snapshot carries no value for this metric",
    id: "proses sebelumnya yang snapshot-nya tidak memuat nilai untuk metrik ini",
  },
  "doc.historical.exclusion.fidelity_tier_differs": {
    en: "a prior run collected at a different fidelity tier",
    id: "proses sebelumnya yang dikumpulkan pada tingkat fidelitas berbeda",
  },
  "doc.historical.no_narrative": {
    en: "The historical commentary could not be written for this report.",
    id: "Ulasan historis tidak dapat ditulis untuk laporan ini.",
  },
  "doc.historical.no_prior_runs": {
    en: "No prior verified period is available for this trend.",
    id: "Tidak ada periode terverifikasi sebelumnya yang tersedia untuk tren ini.",
  },
  "doc.historical.monthly_statement": {
    en: "Historical trend: {count} of {requested} requested calendar months measured. Months without measurements are not plotted.",
    id: "Tren historis: {count} dari {requested} bulan kalender yang diminta telah diukur. Bulan tanpa pengukuran tidak diplot.",
  },
  "doc.historical.monthly_verification_note": {
    en: "Monthly values come from this report's collected snapshot and are checked against its figure ledger.",
    id: "Nilai bulanan berasal dari snapshot yang dikumpulkan untuk laporan ini dan diperiksa terhadap buku besar angkanya.",
  },
  "doc.historical.verification_note": {
    en: "Each historical point was verified against its own run's verification record. The replay of this run re-verified this run's snapshot alone.",
    id: "Setiap titik historis telah diverifikasi terhadap catatan verifikasi prosesnya sendiri. Pemutaran ulang proses ini hanya memverifikasi ulang snapshot proses ini.",
  },
  "ui.activity.label": {
    en: "Run activity",
    id: "Aktivitas proses",
  },
  "ui.download.heading": {
    en: "Download",
    id: "Unduh",
  },
  "ui.download.description": {
    en: "Every figure in these documents traces to this run's snapshot. Links are minted when you press the button and expire within five minutes.",
    id: "Setiap angka dalam dokumen ini terlacak ke snapshot proses ini. Tautan dibuat saat Anda menekan tombol dan kedaluwarsa dalam lima menit.",
  },
  "ui.download.preparing": {
    en: "Preparing…",
    id: "Menyiapkan…",
  },
  "ui.fidelity.baseline_title": {
    en: "Platform metrics only. Averages, minima and maxima are exact. Percentiles are estimates and are labelled as such wherever they appear. Per-volume disk free space and guest-observed memory are not available at this tier.",
    id: "Hanya metrik platform. Rata-rata, minimum dan maksimum bersifat eksak. Persentil merupakan estimasi dan diberi label demikian di setiap kemunculannya. Ruang disk bebas per volume dan memori yang teramati guest tidak tersedia pada tingkat ini.",
  },
  "ui.fidelity.enhanced_title": {
    en: "Azure Monitor Agent and a Data Collection Rule are in place, so percentiles are true, disk free space is per volume, and memory is guest-observed.",
    id: "Azure Monitor Agent beserta Data Collection Rule telah dipasang, sehingga persentil bersifat benar, ruang disk bebas per volume, dan memori teramati dari guest.",
  },
  "ui.finding.empty_advisory": {
    en: "No advisory findings.",
    id: "Tidak ada temuan saran.",
  },
  "ui.finding.advisory_heading": {
    en: "Advisory findings",
    id: "Temuan saran",
  },
  "ui.finding.advisory_note": {
    en: "Recorded for review. None of these affected the verification status.",
    id: "Dicatat untuk ditinjau. Tidak ada yang memengaruhi status verifikasi.",
  },
  "ui.finding.blocking_heading": {
    en: "Blocking findings",
    id: "Temuan pemblokir",
  },
  "ui.finding.blocking_empty": {
    en: "The verification failed but recorded no blocking finding, which is itself a defect worth reporting.",
    id: "Verifikasi gagal tetapi tidak mencatat temuan pemblokir, yang merupakan cacat yang patut dilaporkan.",
  },
  "ui.provenance.snapshot_path": {
    en: "Snapshot path",
    id: "Jalur snapshot",
  },
  "ui.provenance.unavailable": {
    en: "Provenance unavailable for this figure.",
    id: "Asal data tidak tersedia untuk angka ini.",
  },
  "ui.run_form.subscription_label": {
    en: "Connection",
    id: "Koneksi",
  },
  "ui.run_form.template_label": {
    en: "Report profile",
    id: "Profil laporan",
  },
  "ui.run_form.submit": {
    en: "Request a report",
    id: "Minta laporan",
  },
  "ui.run_form.submitting": {
    en: "Requesting…",
    id: "Meminta…",
  },
  "ui.run_form.no_subscriptions": {
    en: "Connect an Azure subscription before requesting a report. Nothing can be collected until read at subscription scope has been proved.",
    id: "Hubungkan langganan Azure sebelum meminta laporan. Tidak ada yang dapat dikumpulkan hingga pembacaan pada cakupan langganan terbukti.",
  },
  "ui.run_form.duration_hint": {
    en: "A run takes 8 to 12 minutes at a few hundred resources. It is recorded rather than streamed, so closing this tab does not affect it.",
    id: "Sebuah proses membutuhkan 8 hingga 12 menit pada beberapa ratus sumber daya. Hasilnya dicatat bukan dialirkan, jadi menutup tab ini tidak berpengaruh.",
  },
  "ui.run_list.empty_heading": {
    en: "No reports yet",
    id: "Belum ada laporan",
  },
  "ui.run_list.empty_description": {
    en: "A run collects utilization for every resource in scope over a period you choose, then writes one immutable snapshot. It takes 8 to 12 minutes at a few hundred resources, and closing the tab does not affect it.",
    id: "Sebuah proses mengumpulkan utilisasi untuk setiap sumber daya dalam cakupan selama periode yang Anda pilih, lalu menulis satu snapshot yang tidak dapat diubah. Prosesnya membutuhkan 8 hingga 12 menit pada beberapa ratus sumber daya, dan menutup tab tidak berpengaruh.",
  },
  "ui.run_list.period": {
    en: "Period",
    id: "Periode",
  },
  "ui.run_list.resources": {
    en: "Resources",
    id: "Sumber daya",
  },
  "ui.run_list.gaps": {
    en: "Gaps",
    id: "Celah",
  },
  "ui.run_list.started": {
    en: "Started",
    id: "Dimulai",
  },
  "ui.run_list.subscription_removed": {
    en: "Connection removed",
    id: "Koneksi dihapus",
  },
  "ui.run_progress.completed": {
    en: "This run completed.",
    id: "Proses ini selesai.",
  },
  "ui.run_progress.failed": {
    en: "This run failed.",
    id: "Proses ini gagal.",
  },
  "ui.run_progress.duration_hint": {
    en: "This usually takes 8 to 12 minutes.",
    id: "Proses ini biasanya membutuhkan 8 hingga 12 menit.",
  },
  "ui.run_progress.path": {
    en: "Every phase of this run",
    id: "Setiap tahap proses ini",
  },
  "ui.run_progress.reconnecting": {
    en: "Reconnecting the live view. The run continues either way — its state is recorded, not streamed.",
    id: "Menghubungkan kembali tampilan langsung. Proses tetap berjalan — statusnya dicatat, bukan dialirkan.",
  },
  /* A finished run's phases, replayed from its recorded timings. */
  "ui.run_replay.heading": {
    en: "Run",
    id: "Proses",
  },
  "ui.run_replay.elapsed": {
    en: "elapsed",
    id: "berlangsung",
  },
  "ui.run_replay.phases_label": {
    en: "Run phases",
    id: "Tahapan proses",
  },
  "ui.run_replay.not_recorded": {
    en: "This run finished before phase timings were recorded, so its queue wait and total are real and the replay paces the other phases evenly.",
    id: "Proses ini selesai sebelum waktu tiap tahap dicatat, jadi waktu antre dan totalnya nyata, dan pemutaran ulang membagi tahap lainnya secara merata.",
  },
  "ui.run_replay.watch": {
    en: "Replay run",
    id: "Putar ulang proses",
  },
  "ui.run_replay.run_time": {
    en: "run time",
    id: "waktu proses",
  },
  "ui.run_replay.stop": {
    en: "Stop",
    id: "Hentikan",
  },
  "ui.verification.traced_heading": {
    en: "{count} figures traced to the snapshot",
    id: "{count} angka tertelusur ke snapshot",
  },
  "ui.verification.drift_short": {
    en: "{n} resources re-queried",
    id: "{n} sumber daya dikueri ulang",
  },
  "ui.snapshot.subtitle": {
    en: "Content-addressed: its id is the hash of its bytes.",
    id: "Beralamat konten: id-nya adalah hash dari isinya.",
  },
  "ui.gap_list.description": {
    en: "What couldn’t be read, recorded instead of filled with zeros. A gap is information, not a failure.",
    id: "Apa yang tidak dapat dibaca, dicatat alih-alih diisi nol. Celah adalah informasi, bukan kegagalan.",
  },
  "ui.run_form.provider_presets": {
    en: "Showing {provider} presets, the source this connector reads.",
    id: "Menampilkan preset {provider}, sumber yang dibaca konektor ini.",
  },
  "ui.run_form.no_provider_presets": {
    en: "No {provider} preset yet. A preset is written for one source, so create one for {provider} first.",
    id: "Belum ada preset {provider}. Preset ditulis untuk satu sumber, jadi buat preset untuk {provider} terlebih dahulu.",
  },
  "ui.run_table.figures": {
    en: "Figures",
    id: "Angka",
  },
  "ui.run_table.local_zone": {
    en: "WIB",
    id: "WIB",
  },
  /* The three busiest virtual machines on the report page. */
  "ui.utilization.cpu_short": {
    en: "CPU",
    id: "CPU",
  },
  "ui.utilization.memory_short": {
    en: "Memory",
    id: "Memori",
  },
  "ui.report_tabs.overview": {
    en: "Overview",
    id: "Ringkasan",
  },
  "ui.report_tabs.proof": {
    en: "Proof",
    id: "Bukti",
  },
  "ui.report_tabs.gaps": {
    en: "Gaps",
    id: "Celah",
  },
  "ui.utilization.compact_heading": {
    en: "Busiest machines",
    id: "Mesin tersibuk",
  },
  "ui.utilization.compact_description": {
    en: "Average for the period, CPU and memory",
    id: "Rata-rata selama periode, CPU dan memori",
  },
  "ui.utilization.heading": {
    en: "Utilization",
    id: "Utilisasi",
  },
  "ui.utilization.description": {
    en: "Top {count} virtual machines by average CPU for the period, from the snapshot this report was compiled from.",
    id: "{count} mesin virtual teratas berdasarkan rata-rata CPU pada periode ini, dari snapshot yang menjadi dasar laporan ini.",
  },
  "ui.utilization.col_resource": {
    en: "Resource",
    id: "Sumber daya",
  },
  "ui.utilization.col_cpu": {
    en: "Average CPU",
    id: "Rata-rata CPU",
  },
  "ui.utilization.col_memory": {
    en: "Memory in use",
    id: "Memori terpakai",
  },
  "ui.utilization.col_finding": {
    en: "Finding",
    id: "Temuan",
  },
  "ui.utilization.idle": {
    en: "Under {percent}% all period",
    id: "Di bawah {percent}% sepanjang periode",
  },
  "ui.run_progress.collection_gaps": {
    en: "Collection gaps",
    id: "Celah pengumpulan",
  },
  "ui.snapshot.no_snapshot": {
    en: "This run produced no snapshot, so there is nothing to trace its figures to.",
    id: "Proses ini tidak menghasilkan snapshot, sehingga tidak ada yang dapat ditelusuri angkanya.",
  },
  "ui.snapshot.label_snapshot": {
    en: "Snapshot",
    id: "Cuplikan",
  },
  "ui.snapshot.label_grain": {
    en: "Grain",
    id: "Granularitas",
  },
  "ui.snapshot.label_window": {
    en: "Window",
    id: "Jendela",
  },
  "ui.snapshot.label_timezone": {
    en: "Timezone",
    id: "Zona waktu",
  },
  "ui.snapshot.label_collected_utc": {
    en: "Collected (UTC)",
    id: "Dikumpulkan (UTC)",
  },
  "ui.snapshot.label_resources": {
    en: "Resources",
    id: "Sumber daya",
  },
  "ui.snapshot.label_gaps_recorded": {
    en: "Gaps recorded",
    id: "Celah tercatat",
  },
  "ui.snapshot.label_fidelity": {
    en: "Fidelity",
    id: "Ketelitian",
  },
  "ui.snapshot.copy_snapshot_id": {
    en: "Copy the snapshot id",
    id: "Salin ID snapshot",
  },
  "ui.verification.absent_description": {
    en: "This report carries no completed verification, so nothing here is presented as proven and no document is offered for download. A report is delivered only behind a passing verification.",
    id: "Laporan ini tidak memiliki verifikasi yang selesai, sehingga tidak ada yang disajikan sebagai terbukti dan tidak ada dokumen yang ditawarkan untuk diunduh. Laporan hanya dikirim setelah verifikasi berhasil.",
  },
  "ui.verification.not_delivered_heading": {
    en: "Not delivered",
    id: "Tidak dikirimkan",
  },
  "ui.verification.replay_heading": {
    en: "Deterministic replay",
    id: "Pemutaran ulang deterministik",
  },
  "ui.verification.replay_not_possible": {
    en: "Not possible for this run — the archived responses it would have re-folded are unavailable, so neither a match nor a mismatch is reported.",
    id: "Tidak memungkinkan untuk proses ini — respons terarsip yang akan dihimpun ulang tidak tersedia, sehingga tidak ada kecocokan maupun ketidakcocokan yang dilaporkan.",
  },
  "ui.verification.drift_heading": {
    en: "Sampled drift (advisory)",
    id: "Penyimpangan tersampel (saran)",
  },
  "ui.verification.drift_empty": {
    en: "No drift sample was recorded for this verification.",
    id: "Tidak ada sampel penyimpangan yang dicatat untuk verifikasi ini.",
  },
  "ui.failure.subscription_label": {
    en: "Connection",
    id: "Koneksi",
  },
  "ui.failure.period_label": {
    en: "Period",
    id: "Periode",
  },
  "ui.failure.no_artifact": {
    en: "No report was produced, and there is nothing to download.",
    id: "Tidak ada laporan yang dihasilkan, dan tidak ada yang dapat diunduh.",
  },
  "ui.failure.artifact_produced": {
    en: "An artifact was produced before the failure.",
    id: "Sebuah artefak dihasilkan sebelum kegagalan.",
  },
  "ui.failure.what_to_check": {
    en: "What to check",
    id: "Yang perlu diperiksa",
  },
  "ui.failure.runtime_reported": {
    en: "What the runtime reported",
    id: "Yang dilaporkan runtime",
  },
  "ui.inspect.heading": {
    en: "Inspect figures",
    id: "Periksa angka",
  },
  "ui.inspect.hint": {
    en: "— trace any number back to the snapshot it came from",
    id: "— telusuri setiap angka kembali ke snapshot asalnya",
  },
  "ui.gap_list.pagination": {
    en: "Showing {shownGroups} of {totalGroups} groups ({shownEntries} of {totalEntries} entries).",
    id: "Menampilkan {shownGroups} dari {totalGroups} grup ({shownEntries} dari {totalEntries} entri).",
  },
  "ui.preview.approximation_notice": {
    en: "This approximates {divergences}. The delivered result is the .pdf below. Hover or focus any figure to see where it came from.",
    id: "Ini memperkirakan {divergences}. Hasil yang dikirimkan adalah .pdf di bawah. Arahkan atau fokuskan angka mana pun untuk melihat asalnya.",
  },
  "ui.preview.delivered_notice": {
    en: "The delivered result is the .pdf below. Hover or focus any figure to see where it came from.",
    id: "Hasil yang dikirimkan adalah .pdf di bawah. Arahkan atau fokuskan angka mana pun untuk melihat asalnya.",
  },
  "ui.preview.heading_approximation": {
    en: "Reading view — an approximation of the delivered page",
    id: "Tampilan baca — perkiraan halaman yang dikirimkan",
  },
  "ui.preview.heading_extract": {
    en: "Reading view — a text extract",
    id: "Tampilan baca — ekstrak teks",
  },
  "ui.run_form.no_selectable_hint": {
    en: "None of your subscriptions can start a run yet. Each one needs a proved subscription-scope Reader assignment and a client secret Azure still accepts.",
    id: "Tidak ada langganan Anda yang bisa memulai proses. Masing-masing membutuhkan penugasan Reader lingkup langganan yang telah dibuktikan dan secret klien yang masih diterima Azure.",
  },
  "ui.run_form.no_templates_hint": {
    en: "You have no report profiles. The three starters are created with your account; if none is listed, author one in the wizard.",
    id: "Anda tidak memiliki profil laporan. Tiga profil awal dibuat bersama akun Anda; jika tidak ada yang tercantum, buat satu di wizard.",
  },
  "ui.run_form.no_template_versions_hint": {
    en: "None of your report profiles has a saved version yet. A report profile gets its first version when the wizard's last step completes.",
    id: "Belum ada profil laporan Anda yang memiliki versi tersimpan. Profil laporan mendapat versi pertamanya saat langkah terakhir wizard selesai.",
  },
  "ui.run_form.no_version": {
    en: "No saved version",
    id: "Belum ada versi tersimpan",
  },
  "ui.run_form.pinned_version_hint": {
    en: "Pins version {version}",
    id: "Menggunakan versi {version}",
  },
  "ui.run_form.front_matter_heading": {
    en: "Document details",
    id: "Detail dokumen",
  },
  "ui.run_form.front_matter_hint": {
    en: "This report profile renders a cover and a document-control page, so a run needs a revision row. It is printed in the document and is not collected from Azure.",
    id: "Profil laporan ini menghasilkan halaman sampul dan halaman kendali dokumen, sehingga proses memerlukan baris revisi. Baris tersebut dicetak di dokumen dan tidak dikumpulkan dari Azure.",
  },
  "ui.run_form.revision_label": {
    en: "Revision",
    id: "Revisi",
  },
  "ui.run_form.revision_note_label": {
    en: "Revision note",
    id: "Catatan revisi",
  },
  "ui.run_form.revision_author_label": {
    en: "Author",
    id: "Penulis",
  },
  "ui.scan.heading": {
    en: "What is in this subscription",
    id: "Isi langganan ini",
  },
  "ui.scan.resources_label": {
    en: "Resources",
    id: "Sumber daya",
  },
  "ui.scan.types_label": {
    en: "Types",
    id: "Tipe",
  },
  "ui.scan.regions_label": {
    en: "Regions",
    id: "Region",
  },
  "ui.scan.groups_label": {
    en: "Resource groups",
    id: "Grup sumber daya",
  },
  "ui.scan.rescan": {
    en: "Scan",
    id: "Pindai ulang",
  },
  "ui.scan.rescan_running": {
    en: "Scanning…",
    id: "Memindai…",
  },
  "ui.scan.rescan_failed": {
    en: "The scan could not be started.",
    id: "Pemindaian tidak dapat dimulai.",
  },
  "ui.scan.rescan_offline": {
    en: "The scan could not be started. Check your connection.",
    id: "Pemindaian tidak dapat dimulai. Periksa koneksi Anda.",
  },
  "ui.scan.failed": {
    en: "The last scan did not finish, so the figures above are not a statement about this subscription. Re-scan to try again.",
    id: "Pemindaian terakhir tidak selesai, sehingga angka di atas bukan pernyataan tentang langganan ini. Pindai ulang untuk mencoba lagi.",
  },
  "ui.scan.failed_code": {
    en: "Reported cause: {code}",
    id: "Penyebab yang dilaporkan: {code}",
  },
  "ui.scan.running": {
    en: "A scan is running. The figures above fill in when it finishes.",
    id: "Pemindaian sedang berjalan. Angka di atas akan terisi setelah selesai.",
  },
  "ui.scan.continue": {
    en: "Continue",
    id: "Lanjutkan",
  },
  "ui.scan.group_compute": {
    en: "Compute",
    id: "Komputasi",
  },
  "ui.scan.group_networking": {
    en: "Networking",
    id: "Jaringan",
  },
  "ui.scan.group_data": {
    en: "Data",
    id: "Data",
  },
  "ui.scan.group_not_reportable": {
    en: "Not reportable",
    id: "Tidak dapat dilaporkan",
  },
  "ui.scan.greyed_note": {
    en: "Greyed types have no catalogue entry, so no section can use them. They are listed so their absence from the report is visible rather than silent.",
    id: "Tipe yang diredam tidak memiliki entri katalog, sehingga tidak ada bagian yang dapat menggunakannya. Tipe tersebut tetap dicantumkan agar ketidakhadirannya dalam laporan terlihat, bukan tersembunyi.",
  },
  "ui.scan.empty_scope": {
    en: "This subscription returned no resources in scope. Fix that before authoring a profile: a report over an empty scope would pass every check and prove nothing.",
    id: "Langganan ini tidak mengembalikan sumber daya dalam cakupan. Perbaiki hal itu sebelum menyusun profil: laporan atas cakupan kosong akan lolos setiap pemeriksaan dan tidak membuktikan apa pun.",
  },
  "ui.scan.fallback_region": {
    en: "Batch metrics are refused in {region}. Metrics there are collected one resource at a time; the {count} resources in that region may return no samples and would then appear as recorded gaps.",
    id: "Metrik batch ditolak di {region}. Metrik di sana dikumpulkan satu sumber daya sekaligus; {count} sumber daya di region tersebut mungkin tidak mengembalikan sampel dan akan tercatat sebagai celah.",
  },
  "ui.scan.limits_note": {
    en: "A scan is a point-in-time observation. Every run re-resolves each section's rule against its own snapshot, so a section's estimate here is an estimate.",
    id: "Pemindaian adalah pengamatan pada satu titik waktu. Setiap proses menyelesaikan ulang aturan setiap bagian terhadap snapshot-nya sendiri, sehingga estimasi bagian di sini hanyalah estimasi.",
  },
  "ui.run_form.front_matter_incomplete": {
    en: "Fill in the revision, note and author before requesting this report.",
    id: "Isi revisi, catatan, dan penulis sebelum meminta laporan ini.",
  },
  "ui.run_form.incidents_heading": {
    en: "Incidents this period",
    id: "Insiden periode ini",
  },
  "ui.run_form.incidents_hint": {
    en: "Optional. Each one prints in the report's Incident Report table, ahead of its blank rows — which stay fillable in the Word file and both PDFs.",
    id: "Opsional. Setiap insiden dicetak di tabel Laporan Insiden, sebelum baris kosongnya — yang tetap dapat diisi di file Word dan kedua PDF.",
  },
  "ui.run_form.regions_heading": {
    en: "Regions",
    id: "Region",
  },
  "ui.run_form.regions_all": {
    en: "All enabled regions",
    id: "Semua region yang aktif",
  },
  "ui.run_form.regions_all_detail": {
    en: "The {count} regions this account's last Verify listed as enabled.",
    id: "{count} region yang tercatat aktif pada Verifikasi terakhir akun ini.",
  },
  "ui.run_form.regions_some": {
    en: "Only the regions I choose",
    id: "Hanya region yang saya pilih",
  },
  "ui.run_form.regions_some_detail": {
    en: "The report covers only the resources in these regions.",
    id: "Laporan hanya mencakup sumber daya di region ini.",
  },
  "ui.run_form.regions_picked": {
    en: "{picked} of {total} regions chosen.",
    id: "{picked} dari {total} region dipilih.",
  },
  "ui.run_form.regions_none_picked": {
    en: "Choose at least one region, or cover all enabled regions.",
    id: "Pilih minimal satu region, atau cakup semua region yang aktif.",
  },
  "ui.request_summary.regions_all": {
    en: "All enabled ({count})",
    id: "Semua yang aktif ({count})",
  },
  "ui.run_form.incident_case_label": {
    en: "Case",
    id: "Kasus",
  },
  "ui.run_form.incident_date_label": {
    en: "Date",
    id: "Tanggal",
  },
  "ui.run_form.incident_description_label": {
    en: "What happened",
    id: "Yang terjadi",
  },
  "ui.run_form.incident_solution_label": {
    en: "Solution",
    id: "Solusi",
  },
  "ui.run_form.incident_add": {
    en: "Add incident",
    id: "Tambah insiden",
  },
  "ui.run_form.incident_remove": {
    en: "Remove incident {number}",
    id: "Hapus insiden {number}",
  },
  "ui.run_form.incident_number": {
    en: "Incident {number}",
    id: "Insiden {number}",
  },
  "ui.run_form.reuse_label": {
    en: "Reuse the measurements already collected for this period",
    id: "Gunakan kembali pengukuran yang sudah dikumpulkan untuk periode ini",
  },
  "ui.run_form.reuse_detail": {
    en: "Collected {collected}{resources}{gaps}. The figures will match that report exactly. Leave this unticked to measure again — Azure can answer differently for a past period.",
    id: "Dikumpulkan {collected}{resources}{gaps}. Angkanya akan sama persis dengan laporan itu. Biarkan tidak dicentang untuk mengukur ulang — Azure dapat menjawab berbeda untuk periode yang sudah lewat.",
  },
  "ui.run_form.reuse_resources": {
    en: ", {count} resources",
    id: ", {count} sumber daya",
  },
  "ui.run_form.reuse_gaps": {
    en: ", {count} gaps",
    id: ", {count} celah",
  },
  "ui.run_form.period_explanation": {
    en: 'The collection window comes from the report profile\'s own period rule and resolves when the run is enqueued, in {timezone}. A period is local: "July 2026" means July in that zone, not July in UTC.',
    id: 'Jendela pengumpulan berasal dari aturan periode profil laporan dan diselesaikan saat proses diantrekan, dalam {timezone}. Periode bersifat lokal: "Juli 2026" berarti Juli di zona tersebut, bukan Juli dalam UTC.',
  },
  "ui.run_table.profile": {
    en: "Profile",
    id: "Profil",
  },
  "ui.run_table.connection": {
    en: "Connection",
    id: "Koneksi",
  },
  "ui.run_table.status": {
    en: "Status",
    id: "Status",
  },
  "ui.run_table.search_placeholder": {
    en: "Search by profile…",
    id: "Cari berdasarkan profil…",
  },
  "ui.run_table.search_label": {
    en: "Search runs by report profile",
    id: "Cari proses berdasarkan profil laporan",
  },
  "ui.run_table.filter_label": {
    en: "Filter by status",
    id: "Saring berdasarkan status",
  },
  "ui.run_table.status_all": {
    en: "All",
    id: "Semua",
  },
  "ui.run_table.status_completed": {
    en: "Verified",
    id: "Terverifikasi",
  },
  "ui.run_table.status_failed": {
    en: "Not delivered",
    id: "Tidak dikirim",
  },
  "ui.run_table.status_running": {
    en: "In flight",
    id: "Berjalan",
  },
  "ui.run_table.none_shown": {
    en: "No run matches these filters",
    id: "Tidak ada proses yang cocok dengan saringan ini",
  },
  "ui.run_table.previous": {
    en: "Previous",
    id: "Sebelumnya",
  },
  "ui.run_table.next": {
    en: "Next",
    id: "Berikutnya",
  },
  "ui.request_summary.heading": {
    en: "Request summary",
    id: "Ringkasan permintaan",
  },
  "ui.request_summary.subheading": {
    en: "Review before generating.",
    id: "Tinjau sebelum membuat laporan.",
  },
  "ui.request_summary.period_hint": {
    en: "The period is resolved from the saved profile when submitted. Progress appears on the report page.",
    id: "Periode ditentukan dari profil tersimpan saat dikirim. Kemajuannya tampil di halaman laporan.",
  },
  "ui.run_phases.label": {
    en: "Run phases",
    id: "Fase proses",
  },
  "ui.run_phases.complete": {
    en: "Complete",
    id: "Selesai",
  },
  "ui.run_phases.in_progress": {
    en: "In progress",
    id: "Sedang berjalan",
  },
  "ui.run_phases.pending": {
    en: "Pending",
    id: "Menunggu",
  },
  "ui.request_details.heading": {
    en: "Request details",
    id: "Rincian permintaan",
  },
  "ui.request_details.connection": {
    en: "Connection",
    id: "Koneksi",
  },
  "ui.request_details.profile": {
    en: "Profile",
    id: "Profil",
  },
  "ui.request_details.period": {
    en: "Period",
    id: "Periode",
  },
  "ui.request_details.timezone": {
    en: "Timezone",
    id: "Zona waktu",
  },
  "ui.request_details.output": {
    en: "Output",
    id: "Keluaran",
  },
  "ui.request_details.output_value": {
    en: "DOCX and PDF",
    id: "DOCX dan PDF",
  },
  "ui.request_details.not_pinned": {
    en: "Not pinned",
    id: "Tidak disematkan",
  },
  "ui.request_details.version": {
    en: "version",
    id: "versi",
  },
  "ui.run_table.request": {
    en: "Request a report",
    id: "Minta laporan",
  },
  "ui.run_table.version_prefix": {
    en: "version",
    id: "versi",
  },
  "ui.run_table.history": {
    en: "Run history",
    id: "Riwayat proses",
  },
  "ui.run_list.aria_label": {
    en: "Report runs",
    id: "Proses laporan",
  },
  "ui.run_list.utc_suffix": {
    en: "UTC",
    id: "UTC",
  },
  "ui.snapshot.range_to": {
    en: "to",
    id: "hingga",
  },
  "ui.verification.passed_not_delivered": {
    en: "The run did not finish, so no document was produced and none is offered for download. These checks describe the figures that were compiled before it stopped.",
    id: "Proses tidak selesai, sehingga tidak ada dokumen yang dihasilkan dan tidak ada yang ditawarkan untuk diunduh. Pemeriksaan ini menjelaskan angka yang dikompilasi sebelum proses berhenti.",
  },
  "ui.verification.digest_snapshot": {
    en: "Snapshot",
    id: "Cuplikan",
  },
  "ui.verification.digest_docx": {
    en: "Document (.docx)",
    id: "Dokumen (.docx)",
  },
  "ui.verification.digest_pdf": {
    en: "Document (.pdf)",
    id: "Dokumen (.pdf)",
  },
  "ui.verification.pass_summary": {
    en: "{count} figures · every figure traced to snapshot {digest} · verified",
    id: "{count} angka · setiap angka terlacak ke snapshot {digest} · terverifikasi",
  },
  "ui.verification.fail_summary": {
    en: "{count} blocking {noun}. The report was not delivered — no document is offered for download, because no document could be proven against the snapshot.",
    id: "{count} temuan pemblokir {noun}. Laporan tidak dikirimkan — tidak ada dokumen yang ditawarkan untuk diunduh, karena tidak ada dokumen yang dapat dibuktikan terhadap snapshot.",
  },
  "ui.verification.fail_noun_singular": {
    en: "finding",
    id: "temuan",
  },
  "ui.verification.fail_noun_plural": {
    en: "findings",
    id: "temuan",
  },
  "ui.verification.pass_aria": {
    en: "Verification passed. {count} figures traced to the snapshot.",
    id: "Verifikasi berhasil. {count} angka terlacak ke snapshot.",
  },
  "ui.verification.fail_aria": {
    en: "Verification failed with {count} blocking {noun}. The report was not delivered.",
    id: "Verifikasi gagal dengan {count} temuan pemblokir {noun}. Laporan tidak dikirimkan.",
  },
  "ui.verification.replay_folded": {
    en: "{folded} of {named} archived objects re-folded.",
    id: "{folded} dari {named} objek arsip dihimpun ulang.",
  },
  "ui.verification.replay_recomputed_label": {
    en: "recomputed",
    id: "dihitung ulang",
  },
  "ui.verification.digest_recomputed": {
    en: "Recomputed snapshot",
    id: "Snapshot dihitung ulang",
  },
  "ui.verification.checks_heading": {
    en: "Checks",
    id: "Pemeriksaan",
  },
  "ui.verification.fingerprints_heading": {
    en: "Fingerprints",
    id: "Sidik digital",
  },
  "ui.verification.replay_stored_label": {
    en: "· stored",
    id: "· tersimpan",
  },
  "ui.verification.drift_summary": {
    en: "{n} resources re-queried · method {method} · seed",
    id: "{n} sumber daya dikueri ulang · metode {method} · benih",
  },
  "ui.verification.drift_no_seed": {
    en: "No drift sample seed was recorded.",
    id: "Tidak ada benih sampel penyimpangan yang dicatat.",
  },
  "ui.verification.drift_not_requeried": {
    en: "{count} selected resources answered nothing and are recorded as not re-queried rather than as agreeing.",
    id: "{count} sumber daya terpilih tidak menjawab apa pun dan dicatat sebagai tidak dikueri ulang alih-alih sebagai menyetujui.",
  },
  "ui.run_table.delivery_not_sent": {
    en: "Not sent yet",
    id: "Belum dikirim",
  },
  "ui.run_table.delivery_sent": {
    en: "Sent",
    id: "Terkirim",
  },
  "ui.run_table.delivery_partial": {
    en: "Partly sent",
    id: "Terkirim sebagian",
  },
  "ui.run_table.delivery_failed": {
    en: "Send failed",
    id: "Gagal dikirim",
  },
  "ui.run_form.details_summary": {
    en: "How the period and run time work",
    id: "Cara kerja periode dan durasi proses",
  },
  "ui.request_summary.details": {
    en: "Details",
    id: "Rincian",
  },
  "ui.report_decisions.source": {
    en: "As printed in the report’s At a glance",
    id: "Sebagaimana tercetak di Sekilas pada laporan",
  },
  "ui.presets.quick_describe_title": {
    en: "Describe it",
    id: "Jelaskan saja",
  },
  "ui.presets.quick_describe_body": {
    en: "Write a sentence about the report you need. We draft an outline from the existing sections.",
    id: "Tulis satu kalimat tentang laporan yang Anda perlukan. Kami menyusun kerangka dari bagian yang sudah ada.",
  },
  "ui.presets.quick_new_badge": {
    en: "New",
    id: "Baru",
  },
  "ui.presets.quick_starter_title": {
    en: "Start from a starter",
    id: "Mulai dari templat awal",
  },
  "ui.presets.quick_starter_body": {
    en: "Monthly utilisation, executive brief, capacity planning and more.",
    id: "Utilisasi bulanan, ringkasan eksekutif, perencanaan kapasitas, dan lainnya.",
  },
  "ui.presets.quick_blank_title": {
    en: "Blank in the builder",
    id: "Kosong di builder",
  },
  "ui.presets.quick_blank_body": {
    en: "Only the verification appendix. Add sections from the catalogue.",
    id: "Hanya lampiran verifikasi. Tambahkan bagian dari katalog.",
  },
  "ui.presets.quick_unavailable": {
    en: "Choose a customer you can edit in the header to create a preset.",
    id: "Pilih pelanggan yang dapat Anda ubah di header untuk membuat preset.",
  },
  "ui.presets.chooser_title": {
    en: "New preset",
    id: "Preset baru",
  },
  "ui.presets.chooser_body": {
    en: "Pick how you want to start. Every path ends in the same builder.",
    id: "Pilih cara memulai. Semua jalur berakhir di builder yang sama.",
  },
  "ui.presets.col_sections": {
    en: "Sections",
    id: "Bagian",
  },
  "ui.presets.col_customer": {
    en: "Customer",
    id: "Pelanggan",
  },
  "ui.presets.section_count": {
    en: "{count} sections",
    id: "{count} bagian",
  },
  "ui.presets.section_count_one": {
    en: "1 section",
    id: "1 bagian",
  },
  "ui.presets.no_sections": {
    en: "No sections yet",
    id: "Belum ada bagian",
  },
  "ui.presets.no_customer": {
    en: "No customer",
    id: "Tanpa pelanggan",
  },
  "ui.presets.run": {
    en: "Run a report with {name}",
    id: "Jalankan laporan dengan {name}",
  },
  "ui.presets.run_unavailable": {
    en: "Save a version of {name} before running it",
    id: "Simpan versi {name} sebelum menjalankannya",
  },
  "ui.presets.search": {
    en: "Search presets",
    id: "Cari preset",
  },
  "ui.presets.shown": {
    en: "{shown} of {total} shown",
    id: "{shown} dari {total} ditampilkan",
  },
  "ui.presets.filter_label": {
    en: "Filter presets",
    id: "Saring preset",
  },
  "ui.presets.filter_all": {
    en: "All",
    id: "Semua",
  },
  "ui.presets.filter_pending": {
    en: "Edits pending",
    id: "Perubahan tertunda",
  },
  "ui.presets.filter_empty": {
    en: "Empty",
    id: "Kosong",
  },
  "ui.presets.view_label": {
    en: "View",
    id: "Tampilan",
  },
  "ui.presets.view_cards": {
    en: "Cards",
    id: "Kartu",
  },
  "ui.presets.view_list": {
    en: "List",
    id: "Daftar",
  },
  "ui.presets.status_draft": {
    en: "Draft",
    id: "Draf",
  },
  "ui.presets.status_live": {
    en: "Live v{version}",
    id: "Aktif v{version}",
  },
  "ui.presets.status_pending": {
    en: "Live v{version} · edits pending",
    id: "Aktif v{version} · ada perubahan tertunda",
  },
  "ui.presets.status_empty": {
    en: "Live v{version} · empty",
    id: "Aktif v{version} · kosong",
  },
  "ui.presets.edited": {
    en: "Edited {date}",
    id: "Diubah {date}",
  },
  "ui.presets.edit": {
    en: "Edit",
    id: "Ubah",
  },
  "ui.presets.edit_named": {
    en: "Edit {name}",
    id: "Ubah {name}",
  },
  "ui.presets.more": {
    en: "More actions for {name}",
    id: "Tindakan lain untuk {name}",
  },
  "ui.presets.copy_digest": {
    en: "Copy version digest",
    id: "Salin digest versi",
  },
  "ui.presets.duplicate": {
    en: "Duplicate",
    id: "Duplikat",
  },
  "ui.presets.duplicate_unavailable": {
    en: "Duplicating a preset is not built yet",
    id: "Duplikat preset belum tersedia",
  },
  "ui.presets.delete": {
    en: "Delete",
    id: "Hapus",
  },
  "ui.presets.archive": {
    en: "Archive",
    id: "Arsipkan",
  },
  "ui.presets.archive_named": {
    en: "Archive {name}",
    id: "Arsipkan {name}",
  },
  "ui.presets.restore": {
    en: "Restore",
    id: "Pulihkan",
  },
  "ui.presets.restore_named": {
    en: "Restore {name}",
    id: "Pulihkan {name}",
  },
  "ui.presets.filter_archived": {
    en: "Archived",
    id: "Diarsipkan",
  },
  "ui.presets.archive_instead": {
    en: "Archive instead",
    id: "Arsipkan saja",
  },
  "ui.presets.archive_failed": {
    en: "The preset could not be archived ({status}). Try again.",
    id: "Preset tidak dapat diarsipkan ({status}). Coba lagi.",
  },
  "ui.presets.delete_pinned": {
    en: "This preset has already been used to make reports, so it can’t be deleted: every report stays tied to the exact preset version it was built from. Archive it instead. It leaves this page, the Overview and the run pickers, its reports keep working, and you can restore it from the Archived filter.",
    id: "Preset ini sudah dipakai untuk membuat laporan, jadi tidak bisa dihapus: setiap laporan tetap terikat pada versi preset yang dipakai untuk membuatnya. Arsipkan saja. Preset akan hilang dari halaman ini, Ringkasan, dan pilihan preset saat meminta laporan, laporannya tetap berfungsi, dan Anda bisa memulihkannya dari filter Diarsipkan.",
  },
  "ui.presets.empty_card": {
    en: "Open it to add sections",
    id: "Buka untuk menambahkan bagian",
  },
  "ui.presets.sketch": {
    en: "Layout sketch",
    id: "Sketsa tata letak",
  },
  "ui.presets.sketch_label": {
    en: "Layout sketch of {name}, drawn from its sections. Not a rendered page.",
    id: "Sketsa tata letak {name}, digambar dari bagian-bagiannya. Bukan halaman hasil render.",
  },
  "ui.presets.new_card_body": {
    en: "Describe it, a starter, or blank",
    id: "Jelaskan saja, templat awal, atau kosong",
  },
  "ui.presets.none_in_filter": {
    en: "No preset in this filter",
    id: "Tidak ada preset di filter ini",
  },
  "ui.presets.none_match": {
    en: "No preset matches “{query}”",
    id: "Tidak ada preset yang cocok dengan “{query}”",
  },
  "ui.presets.none_hint": {
    en: "Try a shorter search, or a different filter.",
    id: "Coba pencarian yang lebih pendek, atau filter lain.",
  },
  "ui.describe.title": {
    en: "Describe a preset",
    id: "Jelaskan preset",
  },
  "ui.describe.lead": {
    en: "Say what the report is for. We draft an outline from the existing sections, and you open it in the builder when it looks right.",
    id: "Jelaskan untuk apa laporan ini. Kami menyusun kerangka dari bagian yang sudah ada, lalu Anda membukanya di builder bila sudah sesuai.",
  },
  "ui.describe.step_describe": {
    en: "Describe",
    id: "Jelaskan",
  },
  "ui.describe.step_refine": {
    en: "Refine",
    id: "Sempurnakan",
  },
  "ui.describe.step_save": {
    en: "Name and save",
    id: "Beri nama dan simpan",
  },
  "ui.describe.cloud": {
    en: "Cloud",
    id: "Penyedia cloud",
  },
  "ui.describe.cloud_fixed": {
    en: "The cloud is fixed once the preset exists.",
    id: "Cloud tidak dapat diubah setelah preset dibuat.",
  },
  "ui.describe.description_label": {
    en: "What should the report show, and who reads it?",
    id: "Apa yang perlu ditampilkan laporan, dan siapa pembacanya?",
  },
  "ui.describe.description_placeholder": {
    en: "A monthly report for the finance team: what we run, what sits idle, and what has no backup. Keep it to a few pages.",
    id: "Laporan bulanan untuk tim keuangan: apa yang berjalan, apa yang menganggur, dan apa yang belum punya cadangan. Cukup beberapa halaman.",
  },
  "ui.describe.audience": {
    en: "Audience",
    id: "Pembaca",
  },
  "ui.describe.audience_executive": {
    en: "Executive",
    id: "Eksekutif",
  },
  "ui.describe.audience_technical": {
    en: "Technical",
    id: "Teknis",
  },
  "ui.describe.audience_mixed": {
    en: "Mixed",
    id: "Campuran",
  },
  "ui.describe.length": {
    en: "Length",
    id: "Panjang",
  },
  "ui.describe.length_short": {
    en: "Short",
    id: "Singkat",
  },
  "ui.describe.length_standard": {
    en: "Standard",
    id: "Standar",
  },
  "ui.describe.length_detailed": {
    en: "Detailed",
    id: "Rinci",
  },
  "ui.describe.examples": {
    en: "Try one",
    id: "Coba salah satu",
  },
  "ui.describe.example_exec": {
    en: "One page for the board: headline counts and what needs a decision.",
    id: "Satu halaman untuk direksi: angka utama dan hal yang perlu diputuskan.",
  },
  "ui.describe.example_capacity": {
    en: "Capacity review for engineers with peaks and a six-month trend.",
    id: "Tinjauan kapasitas untuk engineer dengan puncak beban dan tren enam bulan.",
  },
  "ui.describe.example_backup": {
    en: "What has no backup and what is open to the internet.",
    id: "Apa yang belum punya cadangan dan apa yang terbuka ke internet.",
  },
  "ui.describe.draft": {
    en: "Draft outline",
    id: "Susun kerangka",
  },
  "ui.describe.redraft": {
    en: "Draft again",
    id: "Susun ulang",
  },
  "ui.describe.drafting": {
    en: "Drafting…",
    id: "Menyusun…",
  },
  "ui.describe.progress_read": {
    en: "Reading your description",
    id: "Membaca deskripsi Anda",
  },
  "ui.describe.progress_choose": {
    en: "Choosing sections from the catalogue",
    id: "Memilih bagian dari katalog",
  },
  "ui.describe.progress_check": {
    en: "Checking the outline against the catalogue",
    id: "Memeriksa kerangka terhadap katalog",
  },
  "ui.describe.how_we_read": {
    en: "How we read it",
    id: "Cara kami memahaminya",
  },
  "ui.describe.not_applied": {
    en: "Not applied",
    id: "Tidak diterapkan",
  },
  "ui.describe.not_applied_note": {
    en: "No preset setting exists for these yet. You can add them by hand in the builder where possible.",
    id: "Belum ada pengaturan preset untuk hal ini. Bila memungkinkan, tambahkan secara manual di builder.",
  },
  "ui.describe.refine_placeholder": {
    en: "Tell us what to change",
    id: "Sebutkan apa yang perlu diubah",
  },
  "ui.describe.refine_apply": {
    en: "Apply",
    id: "Terapkan",
  },
  "ui.describe.refine_shorter": {
    en: "Make it shorter",
    id: "Buat lebih singkat",
  },
  "ui.describe.refine_technical": {
    en: "More technical",
    id: "Lebih teknis",
  },
  "ui.describe.refine_backups": {
    en: "Add backups",
    id: "Tambahkan cadangan",
  },
  "ui.describe.refine_trend": {
    en: "Add a six-month trend",
    id: "Tambahkan tren enam bulan",
  },
  "ui.describe.history": {
    en: "Changes",
    id: "Perubahan",
  },
  "ui.describe.output": {
    en: "Outline",
    id: "Kerangka",
  },
  "ui.describe.output_preview": {
    en: "Page preview",
    id: "Pratinjau halaman",
  },
  "ui.describe.output_empty": {
    en: "The sections, grouped as the document is, why each one is there, and a preview of the first page.",
    id: "Bagian-bagiannya, dikelompokkan seperti dokumennya, alasan tiap bagian, dan pratinjau halaman pertama.",
  },
  "ui.describe.section_count": {
    en: "{count} sections",
    id: "{count} bagian",
  },
  "ui.describe.lookback": {
    en: "{count} months of history",
    id: "Riwayat {count} bulan",
  },
  "ui.describe.remove_section": {
    en: "Remove {name}",
    id: "Hapus {name}",
  },
  "ui.describe.always_included": {
    en: "Always included",
    id: "Selalu disertakan",
  },
  "ui.describe.period_last_full_month": {
    en: "Last full month",
    id: "Bulan penuh terakhir",
  },
  "ui.describe.period_last_30d": {
    en: "Last 30 days",
    id: "30 hari terakhir",
  },
  "ui.describe.contents_on": {
    en: "With a contents page",
    id: "Dengan daftar isi",
  },
  "ui.describe.contents_off": {
    en: "No contents page",
    id: "Tanpa daftar isi",
  },
  "ui.describe.from_starter": {
    en: "The drafting model was unavailable, so this outline is the {name} starter, matched from your description.",
    id: "Model penyusun tidak tersedia, jadi kerangka ini memakai templat awal {name} yang dicocokkan dari deskripsi Anda.",
  },
  "ui.describe.name": {
    en: "Preset name",
    id: "Nama preset",
  },
  "ui.describe.theme": {
    en: "Look",
    id: "Tampilan",
  },
  "ui.describe.open_builder": {
    en: "Open in builder",
    id: "Buka di builder",
  },
  "ui.describe.save_draft": {
    en: "Save as draft",
    id: "Simpan sebagai draf",
  },
  "ui.describe.creating": {
    en: "Creating…",
    id: "Membuat…",
  },
  "ui.describe.save_note": {
    en: "Nothing runs until you save a version in the builder.",
    id: "Tidak ada yang berjalan sampai Anda menyimpan versi di builder.",
  },
  "ui.describe.error_draft": {
    en: "The outline could not be drafted. Try again, or start from a starter.",
    id: "Kerangka tidak dapat disusun. Coba lagi, atau mulai dari templat awal.",
  },
  "ui.describe.error_refine": {
    en: "The outline could not be changed just now. The current outline is kept.",
    id: "Kerangka tidak dapat diubah saat ini. Kerangka sekarang tetap dipakai.",
  },
  "ui.describe.error_create": {
    en: "The preset could not be created.",
    id: "Preset tidak dapat dibuat.",
  },
  "ui.describe.cannot_create": {
    en: "Choose a customer you can edit in the header to save a preset. You can still draft an outline.",
    id: "Pilih pelanggan yang dapat Anda ubah di header untuk menyimpan preset. Anda tetap dapat menyusun kerangka.",
  },
  "ui.describe.group_summary": {
    en: "Summary",
    id: "Ringkasan",
  },
  "ui.describe.group_inventory": {
    en: "Inventory",
    id: "Inventaris",
  },
  "ui.describe.group_utilisation": {
    en: "Utilisation",
    id: "Utilisasi",
  },
  "ui.describe.group_closing": {
    en: "Closing",
    id: "Penutup",
  },
  "ui.describe.language_en": {
    en: "In English",
    id: "Dalam bahasa Inggris",
  },
  "ui.describe.language_id": {
    en: "In Indonesian",
    id: "Dalam bahasa Indonesia",
  },
  "ui.describe.eyebrow": {
    en: "New preset",
    id: "Preset baru",
  },
  "ui.describe.steps": {
    en: "Steps",
    id: "Langkah",
  },
  "ui.describe.example_exec_title": {
    en: "Board one-pager",
    id: "Satu halaman untuk direksi",
  },
  "ui.describe.example_capacity_title": {
    en: "Capacity review",
    id: "Tinjauan kapasitas",
  },
  "ui.describe.example_backup_title": {
    en: "Exposure check",
    id: "Cek celah perlindungan",
  },
  "ui.describe.audience_executive_hint": {
    en: "Headlines and the decisions they need.",
    id: "Angka utama dan keputusan yang dibutuhkan.",
  },
  "ui.describe.audience_technical_hint": {
    en: "Every figure, resource by resource.",
    id: "Setiap angka, per sumber daya.",
  },
  "ui.describe.audience_mixed_hint": {
    en: "Headlines first, then the detail behind them.",
    id: "Angka utama dulu, lalu rincian di baliknya.",
  },
  "ui.describe.length_short_hint": {
    en: "Only the sections that answer the question.",
    id: "Hanya bagian yang menjawab pertanyaannya.",
  },
  "ui.describe.length_standard_hint": {
    en: "The usual set for a report like this.",
    id: "Susunan umum untuk laporan seperti ini.",
  },
  "ui.describe.length_detailed_hint": {
    en: "Every section that fits, with history.",
    id: "Semua bagian yang cocok, beserta riwayatnya.",
  },
  "ui.describe.char_count": {
    en: "{count} / {max}",
    id: "{count} dari {max}",
  },
  "ui.describe.clear": {
    en: "Clear",
    id: "Kosongkan",
  },
  "ui.describe.draft_hint_empty": {
    en: "Write a sentence or pick one above to start.",
    id: "Tulis satu kalimat atau pilih salah satu di atas untuk mulai.",
  },
  "ui.describe.draft_hint_ready": {
    en: "Takes a few seconds. Nothing is saved yet.",
    id: "Butuh beberapa detik. Belum ada yang disimpan.",
  },
  "ui.describe.draft_hint_again": {
    en: "Drafting again replaces the outline on the right.",
    id: "Menyusun ulang mengganti kerangka di sebelah kanan.",
  },
  "ui.describe.output_empty_title": {
    en: "Your outline appears here",
    id: "Kerangka Anda muncul di sini",
  },
  "ui.describe.progress_read_note": {
    en: "What it asks for, and for whom",
    id: "Apa yang diminta, dan untuk siapa",
  },
  "ui.describe.progress_choose_note": {
    en: "{count} {cloud} sections",
    id: "{count} bagian {cloud}",
  },
  "ui.describe.progress_check_note": {
    en: "Each section fits this cloud",
    id: "Setiap bagian cocok untuk cloud ini",
  },
  "ui.describe.stage_read_title": {
    en: "Your description",
    id: "Deskripsi Anda",
  },
  "ui.describe.stage_read_note": {
    en: "Words we noticed are marked as we read.",
    id: "Kata yang kami perhatikan ditandai saat dibaca.",
  },
  "ui.describe.stage_choose_title": {
    en: "Looking through {count} {cloud} sections",
    id: "Menelusuri {count} bagian {cloud}",
  },
  "ui.describe.stage_choose_note": {
    en: "Outlines only use sections that exist for this cloud.",
    id: "Kerangka hanya memakai bagian yang tersedia untuk cloud ini.",
  },
  "ui.describe.drafting_note": {
    en: "Usually a few seconds. Nothing is saved until you choose to.",
    id: "Biasanya beberapa detik. Tidak ada yang disimpan sampai Anda memilihnya.",
  },
  "ui.describe.preview_note": {
    en: "First page in the {name} look. Change the look in the bar below.",
    id: "Halaman pertama dengan tampilan {name}. Ubah tampilan di bilah bawah.",
  },
  "ui.describe.refining": {
    en: "Applying your change…",
    id: "Menerapkan perubahan Anda…",
  },
  "ui.report_cover.prepared_for": {
    en: "Prepared for {customer}",
    id: "Disiapkan untuk {customer}",
  },
  "ui.run_form.step_connection": {
    en: "Read from",
    id: "Baca dari",
  },
  "ui.run_form.step_connection_hint": {
    en: "The connections this customer has granted. Only ready ones can run.",
    id: "Koneksi yang diberikan pelanggan ini. Hanya koneksi yang siap yang dapat dijalankan.",
  },
  "ui.run_form.step_preset": {
    en: "Print with",
    id: "Cetak dengan",
  },
  "ui.run_form.browse_presets": {
    en: "Browse all presets",
    id: "Lihat semua preset",
  },
  "ui.run_form.step_options": {
    en: "Fine-tune",
    id: "Sesuaikan",
  },
  "ui.run_form.step_options_optional": {
    en: "optional",
    id: "opsional",
  },
  "ui.run_form.step_options_hint": {
    en: "Leave these alone for a normal monthly report.",
    id: "Biarkan seperti ini untuk laporan bulanan biasa.",
  },
  "ui.run_form.connection_ready": {
    en: "Ready to read",
    id: "Siap dibaca",
  },
  "ui.request_summary.generate": {
    en: "Generate report",
    id: "Buat laporan",
  },
  "ui.request_summary.sections_label": {
    en: "Sections in this report",
    id: "Bagian dalam laporan ini",
  },
  "ui.request_summary.sections_more": {
    en: "+{count} more",
    id: "+{count} lainnya",
  },
  "ui.run_document.heading": {
    en: "The document",
    id: "Dokumennya",
  },
  "ui.run_document.pages_label": {
    en: "Pages of the document",
    id: "Halaman dokumen",
  },
  "ui.run_document.cover": {
    en: "Cover",
    id: "Sampul",
  },
  "ui.run_document.more": {
    en: "+{count} more",
    id: "+{count} lainnya",
  },
  "ui.run_document.waiting": {
    en: "Pages take shape once the data is collected.",
    id: "Halaman terbentuk setelah data terkumpul.",
  },
  "ui.run_document.compiling": {
    en: "Putting the sections together.",
    id: "Menyusun bagian-bagiannya.",
  },
  "ui.run_document.rendering": {
    en: "Drawing the pages.",
    id: "Menggambar halaman.",
  },
  "ui.run_document.verifying": {
    en: "Checking every figure against the snapshot.",
    id: "Memeriksa setiap angka terhadap snapshot.",
  },
  "ui.run_document.verify_note": {
    en: "Before the report is released, every figure in it is traced back to the collected snapshot.",
    id: "Sebelum laporan dirilis, setiap angka di dalamnya ditelusuri kembali ke snapshot yang dikumpulkan.",
  },
  "ui.run_progress.elapsed": {
    en: "elapsed so far",
    id: "waktu berjalan sejauh ini",
  },
  "ui.run_progress.activity_heading": {
    en: "What the agent has done",
    id: "Yang sudah dikerjakan agen",
  },
  "ui.run_progress.leave_hint": {
    en: "You can leave this page. The run keeps going, and the finished report waits in Reports.",
    id: "Anda boleh meninggalkan halaman ini. Proses tetap berjalan, dan laporan yang selesai menunggu di Laporan.",
  },
  "ui.run_hero.finished": {
    en: "Finished {when}",
    id: "Selesai {when}",
  },
} as const satisfies Record<string, Record<Language, string>>
// --- END MESSAGE CATALOG ---

/** Every declared string id. */
export type MessageId = keyof typeof MESSAGE_CATALOG

/**
 * The id namespace, mirroring the agent's `MESSAGE_ID_PATTERN` by value.
 *
 * A closed prefix set, lowercase ASCII, dotted, at least three segments. Closed
 * because the prefix is what says which half resolves an id, so a fourth prefix
 * appearing in one half and not the other is exactly the drift the mirror guard
 * exists to catch.
 */
export const MESSAGE_ID_PATTERN =
  /^(doc|chart|ui)\.[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/

/** Is this a declared string id? */
export function isMessageId(value: unknown): value is MessageId {
  return typeof value === "string" && value in MESSAGE_CATALOG
}

/**
 * The copy for `id` in `language`, or `undefined`.
 *
 * `undefined` rather than the other language's value, and rather than the id
 * itself: a caller decides what to do about an absence, and neither substitute
 * is safe to make silently. Returning the id would print `ui.download.pdf` on a
 * button; returning the English value would put English in an Indonesian
 * interface, which criterion 15.5 forbids.
 *
 * When `params` is supplied, the resolved string is interpolated by replacing
 * `{key}` placeholders with the corresponding values. The placeholder set of the
 * message must exactly equal the parameter set: a message carrying a placeholder
 * no caller supplies, or a caller supplying a parameter the message does not
 * carry, throws a `MessageInterpolationError` naming the id and both sets.
 */
export function messageText(
  id: MessageId,
  language: Language,
  params?: Record<string, string | number>
): string | undefined {
  const value = MESSAGE_CATALOG[id]?.[language]
  if (value === undefined) return undefined
  if (!params) return value
  const messagePlaceholders = extractPlaceholders(value)
  const callerParameters = new Set(Object.keys(params))
  if (!setsEqual(messagePlaceholders, callerParameters)) {
    throw new MessageInterpolationError(
      id,
      messagePlaceholders,
      callerParameters
    )
  }
  return value.replace(/\{([^}]+)\}/g, (_, key: string) => String(params[key]))
}

/**
 * Extract `{name}` placeholder names from a template string.
 */
function extractPlaceholders(template: string): Set<string> {
  const result = new Set<string>()
  const re = /\{([^}]+)\}/g
  let match: RegExpExecArray | null
  while ((match = re.exec(template)) !== null) {
    result.add(match[1])
  }
  return result
}

function setsEqual(a: Set<string>, b: Set<string>): boolean {
  if (a.size !== b.size) return false
  for (const item of a) {
    if (!b.has(item)) return false
  }
  return true
}

/**
 * The caller's keyword parameters do not exactly match the message's placeholders.
 *
 * Mirrors the agent's `MessageInterpolationError` — same failure, same data,
 * different language.
 */
export class MessageInterpolationError extends Error {
  readonly stringId: string
  readonly messagePlaceholders: Set<string>
  readonly callerParameters: Set<string>

  constructor(
    stringId: string,
    messagePlaceholders: Set<string>,
    callerParameters: Set<string>
  ) {
    super(
      `interpolation mismatch for '${stringId}': ` +
        `the message carries placeholders [${[...messagePlaceholders].sort().join(", ")}] ` +
        `but the caller supplied parameters [${[...callerParameters].sort().join(", ")}]. ` +
        `The two sets must be exactly equal.`
    )
    this.name = "MessageInterpolationError"
    this.stringId = stringId
    this.messagePlaceholders = messagePlaceholders
    this.callerParameters = callerParameters
  }
}
