// Câu hỏi trích từ bộ 26 câu; số câu gốc ở trường n. Trường a là đáp số, dạng mảng số.
{
const r = String.raw, tm = 'https://toanmath.com/';
var CAU_HOI = [
{n:3, src:'Đề HK2 Toán 12, 2018–2019, Sở GD&ĐT Đồng Tháp', url:tm+'2019/04/de-thi-hoc-ky-2-toan-12-nam-hoc-2018-2019-so-gddt-dong-thap.html',
 q:r`Cho $A(1;-2;3)$, $B(3;2;-1)$, $C(0;2;1)$ và mặt phẳng $(P):x+y-2z-6=0$. Điểm $M(a;b;c)$ thuộc $(P)$ sao cho $|\overrightarrow{MA}+\overrightarrow{MB}+2\overrightarrow{MC}|$ đạt giá trị nhỏ nhất. Tính $S=a+b+c$.`, a:[3],
 g:r`<p>$s=1+1+2=4$, tâm tỉ cự $I(1;1;1)$. Biểu thức bằng $4MI$, nhỏ nhất khi $M$ là hình chiếu của $I$ lên $(P)$.</p><p>Thay $(1+t;1+t;1-2t)$ vào $(P)$: $6t-6=0$, $t=1$. Vậy $M(2;2;-1)$ và $S=3$.</p>`},
{n:4, src:'Đề cuối HK1 Toán 12 Chuyên, 2024–2025, THPT chuyên Trần Phú, Hải Phòng, mã đề 201 và 202', url:'https://loigiaitoan.com/uploads/document/toan-12-hk1-de-cuoi-ky-1-toan-12-chuyen-nam-2024-2025-truong-chuyen-tran-phu-hai-phong_FldcuWhoc9_03687b113263135a788b4f0bc9639d95.pdf',
 q:r`Cho $A(2;-3;7)$, $B(0;4;-3)$, $C(4;2;5)$. Điểm $M(x_0;y_0;z_0)$ thuộc mặt phẳng $(Oxy)$ sao cho $|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}|$ có giá trị nhỏ nhất. Tính $P=x_0+y_0+z_0$.`, a:[3],
 g:r`<p>Trọng tâm tam giác $ABC$ là $G(2;1;3)$ và biểu thức bằng $3MG$. Giá trị nhỏ nhất đạt khi $M$ là hình chiếu của $G$ lên $(Oxy)$: $M(2;1;0)$. Vậy $P=3$.</p>`},
{n:5, src:'Thi thử TN THPT 2021, Trường Nguyễn Tất Thành, Hà Nội', url:tm+'2021/03/de-thi-thu-tnthpt-2021-mon-toan-truong-nguyen-tat-thanh-ha-noi.html',
 q:r`Cho $A(1;0;2)$, $B(2;3;-1)$, $C(0;3;2)$ và mặt phẳng $(P):x-2y+2z-7=0$. Khi $M$ thay đổi trên $(P)$, tìm giá trị nhỏ nhất của $E=|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}|$.`, a:[8],
 g:r`<p>Trọng tâm là $G(1;2;1)$ và $E=3MG\ge3\,d(G,(P))$, với $d(G,(P))=\dfrac{|1-4+2-7|}{\sqrt{1+4+4}}=\dfrac83$. Vậy $E_{\min}=8$.</p>`},
{n:8, src:'Kiểm tra định kì Toán 12, 24/03/2019, Trường Nguyễn Khuyến, TP.HCM', url:tm+'2019/04/de-kiem-tra-dinh-ki-toan-12-nam-2019-truong-nguyen-khuyen-tp-hcm-24-03-2019.html',
 q:r`Cho $A(1;2;3)$, $B(-3;4;5)$, $C(1;3;-1)$ và mặt phẳng $(\alpha):2x-y-z=0$. Điểm $M(a;b;c)$ thuộc $(\alpha)$ sao cho $T=MA^2-MB^2+2MC^2$ đạt giá trị nhỏ nhất. Tính $S=a-b+2c$.`, a:[-4],
 g:r`<p>$s=2>0$, $I(3;2;-2)$ và $T=2MI^2+\varphi(I)$, nên $M$ là hình chiếu của $I$ lên $(\alpha)$.</p><p>Thay $(3+2t;2-t;-2-t)$ vào $(\alpha)$: $6t+6=0$, $t=-1$. Vậy $M(1;3;-1)$ và $S=1-3-2=-4$.</p>`},
{n:9, src:'Đề HK2 Toán 12, 2018–2019, Sở GD&ĐT Tây Ninh', url:tm+'2019/05/de-thi-hoc-ki-2-toan-12-nam-hoc-2018-2019-so-gddt-tay-ninh.html',
 q:r`Cho mặt phẳng $(P):x-y+z+2=0$ và hai điểm $A(6;4;-7)$, $B(2;2;-1)$. Điểm $M$ thuộc $(P)$ sao cho $T=MA^2-3MB^2$ đạt giá trị lớn nhất. Tìm tọa độ của $M$ (nhập dạng x;y;z).`, a:[-1,2,1],
 note:'Đề gốc là câu trắc nghiệm; bản trích không kèm phương án nên câu hỏi được phát biểu lại.',
 g:r`<p>$s=1-3=-2<0$, $I(0;1;2)$ và $T=-2MI^2+\varphi(I)$. Vì $s<0$, $T$ lớn nhất khi $MI$ nhỏ nhất, tức $M$ là hình chiếu của $I$ lên $(P)$.</p><p>Thay $(t;1-t;2+t)$ vào $(P)$: $3t+3=0$, $t=-1$. Vậy $M(-1;2;1)$.</p>`},
{n:13, src:'Đánh giá chất lượng Toán 12 lần 1, 2020–2021, THPT chuyên KHTN, Hà Nội', url:tm+'2021/01/de-danh-gia-chat-luong-toan-12-lan-1-nam-2020-2021-truong-chuyen-khtn-ha-noi.html',
 q:r`Cho $A(1;0;2)$, $B(1;1;3)$, $C(3;2;0)$ và mặt phẳng $(P):x+2y-2z+1=0$. Điểm $M(a;b;c)$ thuộc $(P)$ sao cho $MA^2+2MB^2-MC^2$ đạt giá trị nhỏ nhất. Tính $a+b+c$.`, a:[43/9],
 g:r`<p>$s=2>0$, $I(0;0;4)$. Điểm $M$ là hình chiếu của $I$ lên $(P)$.</p><p>Thay $(t;2t;4-2t)$ vào $(P)$: $9t-7=0$, $t=\dfrac79$. Vậy $M\left(\dfrac79;\dfrac{14}9;\dfrac{22}9\right)$ và $a+b+c=\dfrac{43}9$.</p>`},
{n:14, src:'Thi thử TN THPT 2025–2026, Hà Nội', url:'https://khoahoc.vietjack.com/question/2169824/trong-khong-gian-oxyz-cho-hai-diem-a-2-0-1-b-1-6-7-va-mat-phang-p-x-y-z-3-0-xet',
 q:r`Cho $A(2;0;1)$, $B(-1;-6;7)$ và mặt phẳng $(P):x-y+z-3=0$. Với $M$ thuộc $(P)$, tìm giá trị nhỏ nhất của $2MA^2+MB^2$.`, a:[63],
 note:'Nguồn in A(2;0;-1), nhưng lời giải và đáp số 63 kèm theo ứng với A(2;0;1). Trang này dùng A(2;0;1).',
 g:r`<p>$s=3>0$, $I(1;-2;3)$ và $2MA^2+MB^2=3MI^2+2IA^2+IB^2$, với $IA^2=9$, $IB^2=36$.</p><p>$MI\ge d(I,(P))=\dfrac{|1+2+3-3|}{\sqrt3}=\sqrt3$. Giá trị nhỏ nhất là $3\cdot3+18+36=63$.</p>`},
{n:6, src:'Thi thử TN THPT 2023, Liên trường THPT Nghệ An', url:tm+'2023/01/de-thi-thu-tot-nghiep-thpt-nam-2023-mon-toan-lien-truong-thpt-nghe-an.html',
 q:r`Cho $A(5;-2;0)$, $B(4;5;-2)$, $C(0;3;2)$. Điểm $M$ di chuyển trên trục $Ox$. Đặt $Q=2|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}|+3|\overrightarrow{MB}+\overrightarrow{MC}|$. Giá trị nhỏ nhất của $Q$ có dạng $a\sqrt b$ với $a,b\in\mathbb N$ và $b$ là số nguyên tố. Tính $a+b$.`, a:[43],
 g:r`<p>Gọi $D(3;2;0)$ là trọng tâm tam giác $ABC$ và $E(2;4;0)$ là trung điểm $BC$. Khi đó $Q=2\cdot3MD+3\cdot2ME=6(MD+ME)$.</p><p>$D$, $E$ và trục $Ox$ cùng nằm trong $(Oxy)$, và $D$, $E$ cùng phía đối với $Ox$. Lấy $D'(3;-2;0)$ đối xứng với $D$ qua $Ox$: $MD+ME=MD'+ME\ge D'E=\sqrt{37}$, dấu bằng xảy ra khi $M$ là giao điểm của đoạn $D'E$ với $Ox$.</p><p>Vậy $Q_{\min}=6\sqrt{37}$ và $a+b=43$.</p>`}
];
}
if (typeof module !== 'undefined') module.exports = CAU_HOI;
