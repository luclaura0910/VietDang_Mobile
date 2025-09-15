import {ic_arrow_right} from '@/assets'
import {rootNavigation, startFeature} from '@/common/utils/navigator'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import Header from '@/screens/setting/components/Header'
import {INavigatorProps} from '@/types/navigatorProps'
import {FlatList, View} from 'native-base'
import React, {FC} from 'react'
import {StyleSheet, Text} from 'react-native'

const TermOfServiceScreen: FC<INavigatorProps> = ({navigator, params}) => {
    // const DATA = [
    //     {
    //         title: 'Các điều khoản định nghĩa',
    //         description: (
    //             <Text style={styles.description}>
    //                 <Text>
    //                     <Text style={styles.descriptionBold}>1. </Text>Nhà cung
    //                     cấp ứng dụng mua sắm sản phẩm nha khoa Dentgo (sau đây
    //                     gọi là “
    //                     <Text style={styles.descriptionBold}>Nhà cung cấp</Text>
    //                     ”) là Công ty Cổ Phần Trang Thiết bi Y Nha khoa Việt
    //                     Đăng, được thành lập và hoạt động hợp pháp theo quy định
    //                     của pháp luật Việt Nam.
    //                 </Text>
    //                 {`\n\n`}
    //                 <Text>
    //                     <Text style={styles.descriptionBold}>2. </Text>Ứng dụng
    //                     mua sắm sản phẩm nha khoa Dentgo (sau đây gọi là “
    //                     <Text style={styles.descriptionBold}>Dentgo”</Text>) là
    //                     nền tảng kỹ thuật và cơ sở hạ tầng để cung cấp dịch vụ
    //                     đặt mua vật tư tiêu hao, dụng cụ, trang thiết bị và các
    //                     gói dịch vụ hỗ trợ – kỹ thuật liên quan các loại trong
    //                     ngành Nha khoa (sau đây gọi là “
    //                     <Text style={styles.descriptionBold}>các sản phẩm</Text>
    //                     ”) của Nhà cung cấp cho Người sử dụng.
    //                 </Text>
    //                 {`\n\n`}
    //                 <Text style={styles.descriptionBold}>3. </Text>
    //                 <Text>
    //                     Người sử dụng ứng dụng Dentgo (sau đây gọi là “
    //                     <Text style={styles.descriptionBold}>
    //                         Người sử dụng
    //                     </Text>
    //                     ”) là cá nhân hay đơn vị chuyên môn trong lãnh vực nha
    //                     khoa sở hữu tài khoản hợp pháp để sử dụng các tính năng
    //                     đặt – mua hàng và các dịch vụ hỗ trợ kỹ thuật trực tuyến
    //                     trên ứng dụng Dentgo của Nhà cung cấp; đồng thời là
    //                     người được hưởng lợi trực tiếp các giá trị gia tăng về
    //                     công nghệ từ Nhà cung cấp dành riêng cho Khách hàng của
    //                     mình.
    //                     {`\n`}
    //                     Theo quy định, Nhà cung cấp chỉ tạo, cấp và kích hoạt
    //                     tài khoản cho Khách hàng đã có lịch sử giao dịch mua bán
    //                     thực tế được để đặt – mua sản phẩm của Công ty trên ứng
    //                     dụng Dentgo. Dựa vào sự xem xét, cân nhắc của Bộ phận
    //                     kiểm duyệt nội dung của Ban Quản trị ứng dụng, các trao
    //                     đổi trong quá trình báo giá hay nội dung của các đơn đặt
    //                     - mua sản phẩm của Người sử dụng được hoặc không được
    //                     phép đăng tải trên trang thông tin, trang ứng dụng
    //                     Dentgo hay bất kỳ phương tiện truyền thông nào của Nhà
    //                     cung cấp, trên cơ sở bảo mật nội dung kinh doanh, phạm
    //                     vi thông tin trao đổi cho phép và phù hợp với lợi ích
    //                     thương mại song phương giữa của Người sử dụng và Nhà
    //                     cung cấp trên ứng dụng Dentgo; đồng thời phải tuân theo
    //                     quy định tại Thỏa thuận này và pháp luật.
    //                 </Text>
    //                 {`\n\n`}
    //                 <Text style={styles.descriptionBold}>4. </Text>
    //                 <Text>
    //                     Thông tin cá nhân là thông tin gắn với việc xác định
    //                     danh tính của Người sử dụng, do Người sử dụng đồng ý
    //                     cung cấp để tạo tài khoản đăng nhập hệ thống của ứng
    //                     dụng Dentgo của Nhà cung cấp đã được dùng để giao dịch
    //                     theo phương thức truyền thống trước đây.
    //                 </Text>
    //                 {`\n\n`}
    //                 <Text style={styles.descriptionBold}>5. </Text>
    //                 <Text>
    //                     Thông tin riêng là thông tin mà Người sử dụng cung cấp
    //                     trên ứng dụng Dentgo đại chúng khác (tài khoản Facebook,
    //                     Zalo, …), hay các phương tiện thông tin liên lạc khác
    //                     (điện thoại, hộp thư điện tử), hay mã các giấy tờ tùy
    //                     thân (thẻ CCCD gắn chíp, hộ chiếu) dưới hình thức không
    //                     công khai hoặc chỉ công khai cho Ban quản trị, Bộ phận
    //                     Chăm sóc Khách hàng và nhân viên kính doanh chăm sóc đã
    //                     được xác định thông tin cá nhân cụ thể và do Nhà cung
    //                     cấp phân công cụ thể.
    //                 </Text>
    //                 {`\n\n`}
    //                 <Text style={styles.descriptionBold}>6. </Text>
    //                 <Text>
    //                     Thông tin công cộng là thông tin trên ứng dụng Dentgo do
    //                     Nhà cung cấp hoặc Người sử dụng công khai cho tất cả
    //                     những người sử dụng khác được biết mà không cần xác định
    //                     thông tin cá nhân cụ thể của những Người sử dụng đó.
    //                     Hiện tại, các thông tin này chỉ được đăng trên trang
    //                     điện tử chính thức của Nhà cung cấp, bao gồm: thông tin
    //                     sự kiện chuyên ngành, chương trình kinh doanh, hội thảo
    //                     giới thiệu tính năng sản phẩm, chính sách kinh doanh, …
    //                     không bao gồm các thông tin về giá cả.
    //                 </Text>
    //                 {`\n\n`}
    //                 <Text style={styles.descriptionBold}>7. </Text>
    //                 <Text>
    //                     Ban quản trị Ứng dụng Dentgo là bộ phận trực thuộc Nhà
    //                     cung cấp, chịu trách nhiệm quản lý hoạt động của trang
    //                     ứng dụng Dentgo; giải quyết các trường hợp vi phạm,
    //                     khiếu nại của Người sử dụng và các vấn đề khác liên quan
    //                     trong quá trình quản lý hoạt động trang ứng dụng Dentgo.
    //                 </Text>
    //                 {`\n\n`}
    //                 <Text style={styles.descriptionBold}>8. </Text>
    //                 <Text>
    //                     Bộ phận kiểm duyệt nội dung là bộ phận trực thuộc Nhà
    //                     Nhà cung cấp, chịu trách nhiệm kiểm tra, phê duyệt nội
    //                     dung các trao đổi về sản phẩm, các đơn đặt – mua sản
    //                     phẩm, ghi chú trên đơn hàng và phản hồi do Người sử dụng
    //                     cung cấp để đăng tải lên ứng dụng Dentgo ; đồng thời hỗ
    //                     trợ Ban quản trị Ứng dụng Dentgo phát hiện và xử lý vi
    //                     phạm trong quá trình hoạt động trang ứng dụng Dentgo.
    //                 </Text>
    //             </Text>
    //         ),
    //     },
    //     {
    //         title: 'Quy định chung',
    //         description: (
    //             <>
    //                 <Text style={styles.description}>
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         1. Quy định chung khi sử dụng ứng dụng Dentgo
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.1.</Text>{' '}
    //                         Người sử dụng phải đảm bảo các thông tin cá nhân
    //                         (bao gồm họ và tên, tuổi, địa chỉ, email, số điện
    //                         thoại liên hệ,…) mà bạn đang sử dụng và đã được cung
    //                         cấp cho Bộ phận kiểm duyệt, Ban Quản trị mạng và Nhà
    //                         cung cấp là trung thực, mới nhất, đầy đủ và chính
    //                         xác về bản thân bạn. Đồng thời bạn luôn duy trì và
    //                         cập nhật kịp thời dữ liệu đăng ký để bảo đảm rằng dữ
    //                         liệu này là mới nhất, đầy đủ, trung thực và chính
    //                         xác. đầy đủ, trung thực và chính xác.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.2. </Text>
    //                         Người sử dụng tự có trách nhiệm tự bảo vệ mật khẩu
    //                         của bạn trên Ứng dụng Dentgo. Chúng tôi khuyến khích
    //                         bạn nên dùng mật khẩu mang tính bảo mật cao (bao gồm
    //                         chữ thường, chữ hoa, chữ số và ký hiệu cho phép).
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.3. </Text>
    //                         Người sử dụng đồng ý không tái bản, sao chụp, bán,
    //                         bán lại hoặc lợi dụng vì các mục đích thương mại,
    //                         bất kỳ Dịch vụ, tính năng, thông tin sản phẩm nào
    //                         của Ứng dụng Dentgo (bao gồm cả tài khoản của bạn).
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.4. </Text>
    //                         Người sử dụng không truy cập hoặc sử dụng Dịch vụ
    //                         hay tính năng ứng dụng Dentgo bằng các phương thức
    //                         được tự động hóa (như harvesting bots, robot, gián
    //                         điệp hoặc scraper) mà không có sự cho phép của chúng
    //                         tôi.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.5. </Text>
    //                         Nghiêm cấm sử dụng bất kỳ phần nào của ứng dụng
    //                         Dentgo với mục đích thương mại hoặc nhân danh bất kỳ
    //                         đối tác thứ ba nào nếu không được ứng dụng Dentgo
    //                         cho phép bằng văn bản. Nếu vi phạm bất cứ điều nào
    //                         trong điều kiện và điều khoản nêu tại thỏa thuận
    //                         này, Ban Quản trị sẽ hủy tư cách thành viên trên ứng
    //                         dụng Dentgo mà không cần báo trước và tiến hành các
    //                         thủ tục khởi kiện về mặt pháp lý (nếu cần thiết).
    //                         Những pháp lý (nếu cần thiết). Những thông tin sản
    //                         phẩm hiển thị trên Ứng dụng Dentgo là thông tin từ
    //                         Người sử dụng dịch vụ trên Ứng dụng Dentgo cung cấp
    //                         và tương tác lẫn nhau, mà không phải do Ứng dụng
    //                         Dentgo soạn thảo. Một số dịch vụ và tính năng liên
    //                         quan có thể chỉ hiển thị khi đã đăng kí.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.6. </Text>
    //                         Khi Người sử dụng đồng ý đăng kí tư cách thành viên
    //                         để truy cập sử dụng các dịch vụ hoặc tính năng liên
    //                         quan trên Ứng dụng Dentgo, thành viên phải cung cấp
    //                         thông tin xác thực về bản thân và phải cập nhật nếu
    //                         có bất kỳ thay đổi nào. Mỗi người sử dụng Ứng dụng
    //                         Dentgo phải có trách nhiệm giữ bí mật mật khẩu và
    //                         các thông tin định danh tài khoản. Chủ tài khoản
    //                         phải hoàn toàn chịu trách nhiệm cho mọi hoạt động
    //                         được thực hiện dưới tên tài khoản và mật khẩu đã
    //                         đăng kí. mọi hoạt động được thực hiện dưới tên tài
    //                         khoản và mật khẩu đã đăng kí.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.7. </Text>
    //                         Thành viên phải thông báo cho Ban quản trị Ứng dụng
    //                         Dentgo biết khi tài khoản và mật khẩu bị truy cập
    //                         trái phép. Công ty và Ứng dụng Dentgo không chịu bất
    //                         kỳ trách nhiệm nào, dù trực tiếp hay gián tiếp, đối
    //                         với những thiệt hại hoặc mất mát gây ra do thành
    //                         viên không tuân thủ các quy định tại thỏa thuận.
    //                         Trong suốt quá trình đăng ký, thành viên đồng ý nhận
    //                         email quảng cáo từ Ứng dụng Dentgo. Sau đó, nếu
    //                         không muốn tiếp tục nhận mail, thành viên có thể từ
    //                         chối bằng cách nhấp vào đường link được thông báo
    //                         trên Ứng dụng Dentgo. dụng Dentgo. Sau đó, nếu không
    //                         muốn tiếp tục nhận mail, thành viên có thể từ chối
    //                         bằng cách nhấp vào đường link được thông báo trên
    //                         Ứng dụng Dentgo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.8. </Text>
    //                         Ứng dụng Dentgo có quyền thay đổi, chỉnh sửa, thêm
    //                         hoặc lược bỏ bất kỳ phần nào trong thỏa thuận này,
    //                         vào bất cứ lúc nào. Các thay đổi có hiệu lực ngay
    //                         khi được đăng trên trang web mà không cần thông báo
    //                         trước. Vui lòng kiểm tra các điều kiện này để cập
    //                         nhật các thay đổi. Và khi bạn tiếp tục sử dụng trang
    //                         web sau khi các thay đổi về điều khoản và điều kiện
    //                         được đăng tải, có nghĩa là bạn chấp nhận với những
    //                         thay đổi đó. nghĩa là bạn chấp nhận với những thay
    //                         đổi đó.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.9. </Text>
    //                         Trước khi sử dụng Ứng dụng Dentgo, bao gồm nhưng
    //                         không giới hạn việc sử dụng các dịch vụ hay công cụ
    //                         trên website, Người sử dụng và thành viên phải đồng
    //                         ý với các điều khoản và điều kiện cụ thể được qui
    //                         định tại trang web, và được dẫn chiếu ví dụ như nêu
    //                         tại phần Quy định chung này. Trong trường hợp Người
    //                         sử dụng có bất kỳ thắc mắc nào về những điều khoản
    //                         và điều kiện này, vui lòng liên hệ trực tiếp với đôi
    //                         ngũ Ban quản trị, và đội ngũ chăm sóc khách hàng của
    //                         Ứng dụng Dentgo. Mục tiêu của bản thỏa thuận này là
    //                         để tạo ra một hành lang chung và đề ra sự chấp nhận
    //                         các điều khoản và điều kiện giữa Ứng dụng Dentgo và
    //                         người sử dụng.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.10. </Text>
    //                         Người sử dụng được tự do trao đổi, chia sẻ, cung cấp
    //                         thông tin về chất lượng sản phẩm của Nhà cung cấp,
    //                         trừ các nội dung cấm trao đổi, chia sẻ trên ứng dụng
    //                         Dentgo được nêu trong Điều 2 Phần 1 Thỏa thuận này.
    //                     </Text>
    //                 </Text>
    //                 <Text style={[styles.description, {marginTop: 12}]}>
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         2. Các nội dung cấm trao đổi, chia sẻ trên ứng dụng
    //                         Dentgo
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         Người sử dụng đồng ý và cam kết không đăng tải, trao
    //                         đổi, chia sẻ trên các hộp thoại văn bản của ứng dụng
    //                         Dentgo các nội dung bị cấm theo quy định nhà nước
    //                         Cộng hòa Xã hội Chủ nghĩa (CHXHCN) Việt Nam như sau:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.1. </Text>
    //                         Chống lại Nhà nước Cộng hòa Xã hội Chủ nghĩa Việt
    //                         Nam; gây phương hại đến an ninh quốc gia, trật tự an
    //                         toàn xã hội; phá hoại khối đại đoàn kết dân tộc;
    //                         tuyên truyền chiến tranh, khủng bố; gây hận thù, mâu
    //                         thuẫn giữa các dân tộc, sắc tộc, tôn giáo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.2. </Text>
    //                         Tuyên truyền, kích động bạo lực, dâm ô, đồi trụy,
    //                         tội ác, tệ nạn xã hội, mê tín dị đoan, phá hoại
    //                         thuần phong, mỹ tục của dân tộc.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.3. </Text>
    //                         Tiết lộ bí mật nhà nước, bí mật quân sự, an ninh,
    //                         kinh tế, đối ngoại và những bí mật khác do pháp luật
    //                         quy định.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.4. </Text>
    //                         Đưa thông tin xuyên tạc, vu khống, xúc phạm uy tín
    //                         của tổ chức, danh dự và nhân phẩm của cá nhân.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.5. </Text>
    //                         Quảng cáo, tuyên truyền, mua bán hàng hóa, dịch vụ
    //                         bị cấm; truyền bá tác phẩm báo chí, văn học, nghệ
    //                         thuật, xuất bản phẩm bị cấm.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.6. </Text>
    //                         Giả mạo tổ chức, cá nhân và phát tán thông tin giả
    //                         mạo, thông tin sai sự thật xâm hại đến quyền và lợi
    //                         ích hợp pháp của tổ chức, cá nhân.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.7. </Text>
    //                         Đưa thông tin bất hợp pháp, lừa gạt, bôi nhọ, sỉ
    //                         nhục, khiêu dâm, xúc phạm, đe dọa, lăng mạ, thù hận,
    //                         kích động... hoặc trái với chuẩn mực đạo đức chung
    //                         của xã hội.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.8. </Text>
    //                         Nội dung miêu tả tỉ mỉ những hành động dâm ô, bạo
    //                         lực, giết người rùng rợn; các hình ảnh phản cảm,
    //                         thiếu tính nhân văn, không phù hợp với thuần phong,
    //                         mỹ tục Việt Nam.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.9. </Text>
    //                         Tuyên truyền những thông điệp mang tính quảng cáo,
    //                         mời gọi, quảng bá cơ hội đầu tư hay bất kỳ dạng liên
    //                         lạc nào không thuộc phạm vi thông tin trao đổi, chia
    //                         sẻ trên ứng dụng Dentgo để phục vụ cho lợi ích cá
    //                         nhân hoặc tổ chức nào khác.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.10. </Text>
    //                         Đưa thông tin có chứa các loại virus hay các thành
    //                         phần gây nguy hại đến hệ thống ứng dụng Dentgo, máy
    //                         tính, mạng internet và các thông tin bảo mật của Nhà
    //                         cung cấp và/hoặc của Người sử dụng khác trên ứng
    //                         dụng Dentgo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.11. </Text>
    //                         Đưa thông tin xâm phạm quyền tác giả theo quy định
    //                         của Luật Sở hữu trí tuệ hiện hành.
    //                     </Text>
    //                 </Text>
    //                 <Text style={[styles.description, {marginTop: 12}]}>
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         3. Quyền và nghĩa vụ của người sử dụng dịch vụ ứng
    //                         dụng Dentgo
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.1. </Text>
    //                         Quyền của Người sử dụng đối với dịch vụ ứng dụng
    //                         Dentgo của Nhà cung cấp:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>a) </Text>
    //                         Người sử dụng có quyền được hướng dẫn sử dụng các
    //                         công cụ, tính năng dịch vụ của ứng dụng Dentgo, trừ
    //                         các dịch vụ bị cấm theo quy định của pháp luật.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>b) </Text>
    //                         Người sử dụng có quyền được đóng góp ý kiến cho Nhà
    //                         cung cấp trong quá trình sử dụng các dịch vụ ứng
    //                         dụng Dentgo. Các kiến nghị được gửi trực tiếp bằng
    //                         thư hoặc email đến Ban quản trị Ứng dụng Dentgo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>c) </Text>
    //                         Người sử dụng có quyền được bảo vệ bí mật thông tin
    //                         riêng và thông tin cá nhân theo quy định của pháp
    //                         luật.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>d) </Text>
    //                         Người sử dụng có quyền đăng tải bài viết, bình luận
    //                         trên ứng dụng Dentgo thông qua sự kiểm duyệt của Bộ
    //                         phận kiểm duyệt nội dung.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.2. </Text>
    //                         Nghĩa vụ của Người sử dụng bắt buộc phải tuân thủ
    //                         quy chế quản lý, cung cấp và sử dụng dịch vụ ứng
    //                         dụng Dentgo của Nhà cung cấp:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>a) </Text>
    //                         Trước khi sử dụng dịch vụ ứng dụng Dentgo, Người sử
    //                         dụng phải đăng ký tài khoản ứng dụng Dentgo và chịu
    //                         trách nhiệm cho mọi hoạt động dưới tài khoản đó.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>b) </Text>
    //                         Khi đăng ký tài khoản ứng dụng Dentgo, Người sử dụng
    //                         phải đảm bảo cung cấp thông tin chính xác và đầy đủ.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>c) </Text>
    //                         Người sử dụng phải duy trì và cập nhật thông tin cá
    //                         nhân để đảm bảo tính chính xác và mới nhất.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>d) </Text>
    //                         Người sử dụng có trách nhiệm bảo vệ mật khẩu cá nhân
    //                         và được khuyến khích sử dụng mật khẩu có tính bảo
    //                         mật cao.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.3. </Text>
    //                         Nghĩa vụ của Người sử dụng đối với nội dung thông
    //                         tin họ lưu trữ và phát tán trên ứng dụng Dentgo:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>a) </Text>
    //                         Người sử dụng chịu trách nhiệm về các nội dung họ
    //                         đăng tải như bài viết, bình luận trên ứng dụng.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>b) </Text>
    //                         Người sử dụng đồng ý không tái bản, sao chụp hoặc sử
    //                         dụng nội dung vì mục đích thương mại nếu chưa có sự
    //                         đồng ý của Nhà cung cấp.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>c) </Text>
    //                         Người sử dụng phải tuân thủ quy định của pháp luật
    //                         về bảo vệ quyền sở hữu trí tuệ và các quy định liên
    //                         quan.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>d) </Text>
    //                         Người sử dụng cam kết không sử dụng dịch vụ ứng dụng
    //                         Dentgo vào mục đích thương mại hoặc vi phạm pháp
    //                         luật.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>e) </Text>
    //                         Người sử dụng không được hành động gây mất uy tín
    //                         của Nhà cung cấp dưới mọi hình thức.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>f) </Text>
    //                         Người sử dụng phải thông báo cho Ban quản trị Dentgo
    //                         khi tài khoản bị truy cập trái phép.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.4. </Text>
    //                         Nghĩa vụ của Người sử dụng trong việc tuân thủ các
    //                         quy định an toàn và an ninh thông tin:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>a) </Text>
    //                         Người sử dụng có trách nhiệm hợp tác với các cơ quan
    //                         nhà nước khi có yêu cầu điều tra.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>b) </Text>
    //                         Người sử dụng cam kết không xâm phạm hệ thống thông
    //                         tin của ứng dụng hoặc sử dụng dịch vụ trái phép.
    //                     </Text>
    //                 </Text>
    //                 <Text style={[styles.description, {marginTop: 12}]}>
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         4. Quyền và nghĩa vụ của doanh nghiệp thiết lập ứng
    //                         dụng Dentgo
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>4.1. </Text>
    //                         Quyền của Nhà cung cấp đối với hệ thống ứng dụng
    //                         Dentgo:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>a) </Text>
    //                         Nhà cung cấp có toàn quyền bổ sung, sửa đổi hay xóa
    //                         bỏ bất kỳ giao diện, sự trình bày, thành phần hoặc
    //                         chức năng, nội dung của trang ứng dụng Dentgo tại
    //                         bất kỳ thời điểm nào mà không cần báo trước.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>b) </Text>
    //                         Nhà cung cấp có toàn quyền bổ sung, thay đổi hay xóa
    //                         bỏ bất kỳ nội dung nào trong thỏa thuận này mà không
    //                         cần báo trước. Với việc tiếp tục sử dụng dịch vụ
    //                         trên ứng dụng Dentgo sau những thay đổi, bổ sung đó,
    //                         Người sử dụng mặc nhiên đồng ý chấp hành các nội
    //                         dung đã được sửa đổi, bổ sung của Thỏa thuận này.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>c) </Text>
    //                         Nhà cung cấp có quyền không bảo đảm, hoặc cam kết
    //                         rằng mỗi phần nội dung của ứng dụng Dentgo sẽ không
    //                         bị gián đoạn, không có lỗi, không có virus, đúng
    //                         giờ, an toàn, chính xác, ổn định hay bất kỳ nội dung
    //                         nào là an toàn cho Người sử dụng.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>d) </Text>
    //                         Nhà cung cấp có quyền tiến hành xây dựng các chính
    //                         sách dịch vụ áp dụng cho từng đối tượng phù hợp trên
    //                         ứng dụng Dentgo. Các chính sách này sẽ được công bố
    //                         trên ứng dụng Dentgo tại từng thời điểm theo quyết
    //                         định của Ban quản trị Ứng dụng Dentgo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>4.2. </Text>
    //                         Quyền của Nhà cung cấp đối với Người sử dụng dịch vụ
    //                         ứng dụng Dentgo:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>a) </Text>
    //                         Nhà cung cấp có quyền yêu cầu Người sử dụng cung cấp
    //                         các thông tin cá nhân cần thiết để được sử dụng dịch
    //                         vụ ứng dụng Dentgo, và hưởng phí dịch vụ áp dụng
    //                         trên ứng dụng Dentgo tùy thuộc vào quy định và chính
    //                         sách của Nhà cung cấp tại từng thời điểm, căn cứ
    //                         theo các quy định liên quan của pháp luật Việt Nam.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>b) </Text>
    //                         Nhà cung cấp có quyền tiết lộ bất kỳ nội dung nào mà
    //                         Người sử dụng đăng tải lên ứng dụng Dentgo, bao gồm
    //                         cả thông tin cá nhân của Người sử dụng nếu Người sử
    //                         dụng đồng ý hoặc pháp luật, cơ quan nhà nước có thẩm
    //                         quyền yêu cầu cung cấp hoặc nhằm phục vụ mục đích
    //                         nghiên cứu, cải thiện chất lượng dịch vụ ứng dụng
    //                         Dentgo của Nhà cung cấp.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>c) </Text>
    //                         Nhà cung cấp có toàn quyền xóa bỏ bình luận, bài
    //                         viết của Người sử dụng hoặc từ chối việc truy cập
    //                         của Người sử dụng vào trang ứng dụng Dentgo hoặc bất
    //                         kỳ phần nào của ứng dụng Dentgo ngay lập tức mà
    //                         không cần báo trước nếu Nhà cung cấp phát hiện Người
    //                         sử dụng đã vi phạm bất cứ quy định nào trong thỏa
    //                         thuận này.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>d) </Text>
    //                         Nhà cung cấp có quyền không xác thực bất cứ một vấn
    //                         đề, biến cố hoặc sự kiện nào và với bất kỳ mục đích
    //                         nào, tương ứng với bất kỳ người, sản phẩm hoặc dịch
    //                         vụ nào của một bên thứ ba.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>e) </Text>
    //                         Nhà cung cấp có toàn quyền từ chối xuất bản, loại bỏ
    //                         hoặc ngăn chặn truy cập tới bất kỳ nội dung nào mà
    //                         Người sử dụng đã cung cấp trên ứng dụng Dentgo vào
    //                         bất cứ lúc nào, với bất cứ lý do nào, có hoặc không
    //                         có thông báo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>f) </Text>
    //                         Nhà cung cấp có quyền kiểm tra, xử lý các thông tin
    //                         đăng tải của Người sử dụng cho phù hợp với thuần
    //                         phong mỹ tục, các quy tắc đạo đức, quy tắc đảm bảo
    //                         an ninh quốc gia và các quy định tại Thỏa thuận này
    //                         và pháp luật. Theo đó, Nhà cung cấp có toàn quyền
    //                         cho phép hoặc không cho phép bài viết, bình luận của
    //                         Người sử dụng xuất hiện trên ứng dụng Dentgo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>g) </Text>
    //                         Nếu Người sử dụng không tuân thủ các quy định của
    //                         Nhà cung cấp thì Nhà cung cấp có quyền khóa quyền
    //                         bình luận hoặc quyền đăng bài viết của Người sử dụng
    //                         và/hoặc từ chối, ngừng cung cấp dịch vụ ứng dụng
    //                         Dentgo tùy theo sự xem xét của Nhà cung cấp và mức
    //                         độ vi phạm của hành vi.
    //                     </Text>
    //                 </Text>
    //                 <Text style={[styles.description, {marginTop: 12}]}>
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         5. Cơ chế xử lý đối với thành viên vi phạm thỏa
    //                         thuận:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>5.1. </Text>
    //                         Nguyên tắc xử lý vi phạm : Khi Ban quản trị Ứng dụng
    //                         Dentgo phát hiện Người sử dụng thực hiện hành vi vi
    //                         phạm quy định tại Thỏa thuận này, quy định rằng, dựa
    //                         theo sự xem xét, cân nhắc của Ban quản trị Ứng dụng
    //                         Dentgo về mức độ thiệt hại do hành vi vi phạm của
    //                         Người sử dụng gây ra đối với Hệ thống ứng dụng
    //                         Dentgo và quyền lợi của Người sử dụng khác hay các
    //                         đối tượng có liên quan khác theo quy định tại Thỏa
    //                         thuận này, Ban quản trị Ứng dụng Dentgo sẽ quyết
    //                         định hình thức xử lý vi phạm tương ứng.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>5.2. </Text>
    //                         Quy trình xử lý vi phạm:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         - Bước 1: Ban quản trị Ứng dụng Dentgo gửi thông báo
    //                         nhắc nhở Người sử dụng về hành vi vi phạm bằng tin
    //                         nhắn hoặc thư điện tử hoặc thư thông thường hoặc
    //                         thông báo trên ứng dụng Dentgo (Tối đa mỗi lỗi vi
    //                         phạm chỉ được nhắc nhở 01 (một) lần); nội dung nhắc
    //                         nhở đã bao gồm yêu cầu chấm dứt hành vi vi phạm hoặc
    //                         yêu cầu đính chính, sửa đổi thông tin sai phạm cho
    //                         phù hợp với quy định tại Thỏa thuận này.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         - Bước 2: Trường hợp Người sử dụng tái phạm, tùy
    //                         theo mức độ vi phạm của hành vi mà Ban quản trị Ứng
    //                         dụng Dentgo sẽ quyết định khóa quyền bình luận,
    //                         quyền đăng bài viết hoặc xóa tài khoản ứng dụng
    //                         Dentgo của Người sử dụng vĩnh viễn mà không thông
    //                         báo trước.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         Lưu ý: Trường hợp Người sử dụng thực hiện hành vi vi
    //                         phạm pháp luật, vi phạm quy định tại Thỏa thuận làm
    //                         ảnh hưởng nghiêm trọng đến sự vận hành hệ thống ứng
    //                         dụng Dentgo cũng như quyền lợi của các đối tượng
    //                         khác có liên quan, Ban quản trị Ứng dụng Dentgo sẽ
    //                         quyết định xóa và chặn tài khoản ứng dụng Dentgo của
    //                         Người sử dụng ngay lập tức kể từ lần đầu phát hiện
    //                         vi phạm; đồng thời đưa vụ việc ra cơ quan quản lý
    //                         nhà nước để xử lý theo quy định của pháp luật nước
    //                         Cộng hòa xã hội chủ nghĩa Việt Nam.
    //                     </Text>
    //                 </Text>
    //             </>
    //         ),
    //     },
    //     {
    //         title: 'Chính sách bảo mật',
    //         description: (
    //             <>
    //                 <Text style={[styles.description, {marginTop: 12}]}>
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         1. Cảnh báo về các rủi ro khi lưu trữ, trao đổi,
    //                         chia sẻ thông tin trên ứng dụng Dentgo:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.1. </Text>
    //                         Nhà cung cấp cho phép Người sử dụng đăng tải, lưu
    //                         trữ, gửi hoặc nhận nội dung (từ bài viết hoặc bình
    //                         luận), bao gồm các hình ảnh, clip trên ứng dụng
    //                         Dentgo. Tuy nhiên, Nhà cung cấp không đảm bảo những
    //                         thông tin do Người sử dụng tải lên, lưu trữ, chia sẻ
    //                         trên ứng dụng Dentgo là chính xác, an toàn và không
    //                         chứa đựng các rủi ro về an toàn thông tin.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.2. </Text>
    //                         Trên website của ứng dụng Dentgo có thể xuất hiện
    //                         link website, hoặc biểu tượng website khác, những
    //                         website này có thể không thuộc kiểm soát hoặc sở hữu
    //                         của Nhà cung cấp. Việc truy cập tới các trang khác
    //                         này hoàn toàn có thể gặp rủi ro, nguy hiểm. Người sử
    //                         dụng hoàn toàn chịu trách nhiệm rủi ro khi sử dụng
    //                         website liên kết này. Nhà cung cấp sẽ không chịu
    //                         trách nhiệm về nội dung của bất kỳ website hoặc điểm
    //                         đến nào mà Người sử dụng đã truy cập, sử dụng đường
    //                         link, liên kết hiện trên ứng dụng Dentgo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.3. </Text>
    //                         Người sử dụng phải đảm bảo các nội dung được đăng
    //                         tải lên ứng dụng Dentgo đều không vi phạm luật sở
    //                         hữu trí tuệ của Việt Nam và quốc tế. Sử dụng dịch vụ
    //                         của ứng dụng Dentgo không có nghĩa là Người sử dụng
    //                         có bản quyền sử dụng những nội dung mà người sử dụng
    //                         truy cập được. Người sử dụng không được sử dụng
    //                         những nội dung không phải của mình trên ứng dụng
    //                         Dentgo nếu không xin phép chủ sở hữu hợp pháp hoặc
    //                         thực hiện các thủ tục khác theo luật định.
    //                     </Text>
    //                 </Text>
    //                 <Text style={[styles.description, {marginTop: 12}]}>
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         2. Cơ chế giải quyết khiếu nại, tranh chấp:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.1. </Text>
    //                         Cơ chế giải quyết khiếu nại, tranh chấp
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>a) </Text>
    //                         Bất kỳ tranh chấp phát sinh trong quá trình sử dụng
    //                         dịch vụ ứng dụng Dentgo của Người sử dụng sẽ được
    //                         giải quyết theo các điều kiện tại Thỏa thuận này và
    //                         các quy định của pháp luật hiện hành của nước Cộng
    //                         hòa Xã hội Chủ nghĩa Việt Nam.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>b) </Text>
    //                         Nhà cung cấp chỉ hỗ trợ, giải quyết khiếu nại của
    //                         Người sử dụng trong trường hợp người sử dụng đã ghi
    //                         đầy đủ, trung thực và chính xác thông tin khi đăng
    //                         ký tài khoản.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>c) </Text>
    //                         Mọi tranh chấp trên ứng dụng Dentgo sẽ được giải
    //                         quyết theo tinh thần thương lượng, hòa giải bằng
    //                         cách thu xếp để các bên gặp gỡ và trao đổi trực
    //                         tiếp, hoặc theo bất kỳ biện pháp hòa giải nào khác
    //                         được các bên lựa chọn thông qua chấp thuận bằng văn
    //                         bản.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>d) </Text>
    //                         Bất kỳ khiếu nại nào phát sinh trong quá trình sử
    //                         dụng dịch vụ trên ứng dụng Dentgo đều sẽ được gửi
    //                         đến Ban quản trị Ứng dụng Dentgo theo thông tin sau:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>{`· Hotline: (028) 6292 2245 \n· Email: info@vietdangdental.com`}</Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         Ngay sau khi xảy ra sự kiện phát sinh khiếu nại, Ban
    //                         quản trị Ứng dụng Dentgo sẽ căn cứ từng trường hợp
    //                         cụ thể để có phương án giải quyết phù hợp.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>e) </Text>
    //                         Trường hợp biện pháp thương lượng, hòa giải không
    //                         đạt được kết quả như mong muốn, một trong các bên
    //                         được tự do lựa chọn việc đưa vụ việc ra Tòa án nhân
    //                         dân có thẩm quyền của Việt Nam để giải quyết theo
    //                         quy định của pháp luật Việt Nam.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.2. </Text>
    //                         Quy trình xem xét, giải quyết khiếu nại, tranh chấp:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>a) </Text>
    //                         Ban quản trị Ứng dụng Dentgo tiếp nhận khiếu nại của
    //                         Người sử dụng;
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>b) </Text>
    //                         Ban quản trị Ứng dụng Dentgo chuyển thông tin khiếu
    //                         nại cho phòng ban chịu trách nhiệm giải quyết;
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>c) </Text>
    //                         Trong thời hạn 30 ngày làm việc kể từ ngày nhận được
    //                         khiếu nại của Người sử dụng, Ban quản trị Ứng dụng
    //                         Dentgo trả lời cho Người sử dụng về kết quả giải
    //                         quyết khiếu nại dưới dạng văn bản qua email đăng ký
    //                         của Người sử dụng, đồng thời hỗ trợ các bên thực
    //                         hiện giải quyết tranh chấp cho từng trường hợp cụ
    //                         thể.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>d) </Text>
    //                         Các khiếu nại, tranh chấp không thể giải quyết được
    //                         thông qua thương lượng, hòa giải sẽ được tiến hành
    //                         tại Tòa án có thẩm quyền theo thủ tục tố tụng quy
    //                         định bởi pháp luật Việt Nam.
    //                     </Text>
    //                 </Text>
    //                 <Text style={[styles.description, {marginTop: 12}]}>
    //                     {/* Title */}
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         3. Chính sách thu thập, xử lý dữ liệu thông tin cá
    //                         nhân và bảo vệ thông tin cá nhân, thông tin riêng
    //                         của người sử dụng dịch vụ ứng dụng Dentgo
    //                     </Text>
    //                     {`\n\n`}

    //                     {/* Section 8.1 */}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.1. </Text>
    //                         Về phạm vi thu thập, Nhà cung cấp đảm bảo rằng mọi
    //                         thông tin cá nhân thu thập được trên website ứng
    //                         dụng Dentgo là chỉ dựa trên cơ sở thông tin đăng ký
    //                         và khai báo của Người sử dụng với Nhà cung cấp trong
    //                         lịch sử giao dịch trước đây (xét thời điểm gần
    //                         nhất).
    //                     </Text>
    //                     {`\n\n`}

    //                     {/* Section 8.2 */}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.2. </Text>
    //                         Mục đích sử dụng thông tin:
    //                         {`\n\n`}
    //                         <Text style={styles.descriptionBold}>a) </Text>
    //                         Thông tin được thu thập trên ứng dụng Dentgo sẽ được
    //                         sử dụng rộng khắp trên toàn bộ dịch vụ ứng dụng
    //                         Dentgo mà Nhà cung cấp đang cung cấp cho Người sử
    //                         dụng, đồng thời sẽ được sử dụng cho tất cả các mục
    //                         đích trên ứng dụng Dentgo, để đảm bảo tối ưu hoá
    //                         tính năng và hiệu quả của thông tin được sử dụng.
    //                         {`\n\n`}
    //                         <Text style={styles.descriptionBold}>b) </Text>
    //                         Nhà cung cấp không tiết lộ, chia sẻ, cho thuê, hoặc
    //                         bán những thông tin cá nhân, thông tin riêng của
    //                         Người sử dụng cho các tổ chức, cá nhân khác với bất
    //                         kỳ mục đích nào trừ khi Người sử dụng đồng ý hoặc
    //                         Nhà cung cấp nhận được yêu cầu cung cấp thông tin từ
    //                         các cơ quan nhà nước có thẩm quyền.
    //                     </Text>
    //                     {`\n\n`}

    //                     {/* Section 8.3 */}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.3. </Text>
    //                         Thời gian lưu trữ thông tin: Nhà cung cấp sẽ lưu trữ
    //                         các thông tin cá nhân do Người sử dụng đăng tải trên
    //                         các hệ thống nội bộ của Nhà cung cấp trong quá trình
    //                         cung cấp dịch vụ cho Người sử dụng hoặc cho đến khi
    //                         hoàn thành mục đích thu thập.
    //                     </Text>
    //                     {`\n\n`}

    //                     {/* Section 8.4 */}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.4. </Text>
    //                         Địa chỉ của đơn vị thu thập và quản lý thông tin cá
    //                         nhân: xem thông tin của Ban quản trị Ứng dụng Dentgo
    //                         được đề cập tại điểm d khoản 7.1 điều 7 Thỏa thuận
    //                         này.
    //                     </Text>
    //                     {`\n\n`}

    //                     {/* Section 8.5 */}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.5. </Text>
    //                         Phương tiện và công cụ để Người sử dụng tiếp cận và
    //                         chỉnh sửa dữ liệu cá nhân của mình:
    //                         {`\n\n`}
    //                         <Text style={styles.descriptionBold}>a) </Text>
    //                         Người sử dụng có quyền giữ bí mật và quyền quyết
    //                         định tiết lộ thông tin của mình bao gồm thông tin cá
    //                         nhân, thông tin riêng và các thông tin có liên quan
    //                         khác được cung cấp, trao đổi trên ứng dụng Dentgo;
    //                         đồng thời các thông tin trên của Người sử dụng sẽ
    //                         được Nhà cung cấp bảo vệ khỏi sự truy cập, thu giữ,
    //                         kiểm soát bất hợp pháp và chưa được phép của Người
    //                         sử dụng trừ trường hợp có yêu cầu của cơ quan nhà
    //                         nước có thẩm quyền.
    //                         {`\n\n`}
    //                         <Text style={styles.descriptionBold}>b) </Text>
    //                         Chỉ Người sử dụng có quyền truy cập (bao gồm tạo,
    //                         xem, chỉnh sửa, xóa) và kiểm soát thông tin cá nhân,
    //                         thông tin riêng và các thông tin có liên quan khác
    //                         mà Người sử dụng cung cấp, chia sẻ, trao đổi trên
    //                         ứng dụng Dentgo.
    //                         {`\n\n`}
    //                         <Text style={styles.descriptionBold}>c) </Text>
    //                         Trường hợp Người sử dụng đăng ký sử dụng dịch vụ của
    //                         bên thứ ba trên ứng dụng Dentgo, Người sử dụng đồng
    //                         ý cung cấp thông tin cá nhân, thông tin riêng và các
    //                         thông tin có liên quan khác cho bên thứ ba thì phải
    //                         tự chịu trách nhiệm về sự bảo mật cho các thông tin
    //                         mà mình cung cấp. Nhà cung cấp không có nghĩa vụ đảm
    //                         bảo tính an toàn, riêng tư cho thông tin cá nhân của
    //                         Người sử dụng trong trường hợp này.
    //                     </Text>
    //                     {`\n\n`}

    //                     {/* Section 8.6 */}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.6. </Text>
    //                         Chính sách bảo mật thông tin của Người sử dụng dịch
    //                         vụ ứng dụng Dentgo (cá nhân thành viên):
    //                         {`\n\n`}
    //                         <Text style={styles.descriptionBold}>a) </Text>
    //                         Nhà cung cấp nỗ lực tối đa bảo mật các thông tin cá
    //                         nhân, thông tin riêng của Người sử dụng khỏi sự truy
    //                         cập trái phép. Tuy nhiên, Nhà cung cấp không đảm
    //                         bảo, và không cam kết sẽ ngăn chặn được tất cả các
    //                         truy cập, hoặc xâm nhập, sử dụng thông tin cá nhân
    //                         trái phép nằm ngoài khả năng kiểm soát của Nhà cung
    //                         cấp. Do vậy, Nhà cung cấp sẽ không chịu trách nhiệm
    //                         dưới bất kỳ hình thức nào đối với bất kỳ khiếu nại,
    //                         tranh chấp hoặc thiệt hại nào phát sinh từ hoặc liên
    //                         quan đến việc truy cập, xâm nhập, sử dụng thông tin
    //                         trái phép vượt khỏi mức kiểm soát như trên.
    //                         {`\n\n`}
    //                         <Text style={styles.descriptionBold}>b) </Text>
    //                         Nhà cung cấp thực hiện biện pháp bảo mật thông tin
    //                         cá nhân của Người sử dụng bằng cách:
    //                         {`\n\n`}
    //                         i. Giới hạn thông tin truy cập cá nhân;
    //                         {`\n\n`}
    //                         ii. Sử dụng sản phẩm công nghệ để ngăn chặn truy cập
    //                         máy tính trái phép;
    //                         {`\n\n`}
    //                         iii. Xoá thông tin cá nhân của Người sử dụng khi
    //                         thông tin không còn cần thiết cho mục đích lưu trữ
    //                         hồ sơ của ứng dụng Dentgo.
    //                         {`\n\n`}
    //                         <Text style={styles.descriptionBold}>c) </Text>
    //                         Nếu Người sử dụng cho rằng bảo mật của mình bị xâm
    //                         phạm hay xâm nhập do tình trạng không được đảm bảo
    //                         bảo mật an toàn trên hệ thống bảo mật của ứng dụng
    //                         Dentgo, Người sử dụng có thể liên hệ với Ban quản
    //                         trị Ứng dụng Dentgo để phản ánh và được giải quyết
    //                         vấn đề.
    //                         {`\n\n`}
    //                         <Text style={styles.descriptionBold}>d) </Text>
    //                         Nhà cung cấp có toàn quyền chủ động chỉnh sửa chính
    //                         sách bảo mật thông tin trên ứng dụng Dentgo vào bất
    //                         kỳ thời điểm nào khi cần thiết, hoặc theo quy định
    //                         của pháp luật, nhằm đảm bảo hoạt động tối ưu của ứng
    //                         dụng Dentgo, và đảm bảo nghĩa vụ tôn trọng pháp luật
    //                         luôn được thực thi tuyệt đối. Mọi nội dung của chính
    //                         sách bảo mật thông tin, và các sửa đổi, bổ sung đối
    //                         với chính sách này sẽ luôn được cập nhật và công bố
    //                         trên ứng dụng Dentgo, và sẽ được ghi ngày sửa đổi,
    //                         cập nhật để Người sử dụng dịch vụ có thể nhận biết
    //                         được nội dung mới nhất.
    //                     </Text>
    //                 </Text>
    //             </>
    //         ),
    //     },
    //     {
    //         title: `Chính sách đổi trả/hoàn tiền`,
    //         description: (
    //             <>
    //                 <Text style={styles.description}>
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         1. Chính sách đổi trả/ hoàn tiền của người sử dụng
    //                         dịch vụ ứng dụng Dentgo:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.1. </Text>
    //                         Thời gian yêu cầu trả hàng và hoàn tiền:
    //                         {`\n\n`}
    //                         <Text>
    //                             <Text style={styles.descriptionBold}>a) </Text>
    //                             Khách hàng có thể gửi yêu cầu trả hàng trong
    //                             vòng 7 ngày kể từ lúc đơn hàng được giao hàng
    //                             thành công.
    //                             {`\n\n`}
    //                             <Text style={styles.descriptionBold}>b) </Text>
    //                             Đối với các sản phẩm đông lạnh (trừ trường hợp
    //                             chưa nhận được hàng), khách hàng cần gửi yêu cầu
    //                             trả trong vòng 24 giờ kể từ lúc đơn hàng được
    //                             giao hàng thành công.
    //                             {`\n\n`}
    //                             <Text style={styles.descriptionBold}>c) </Text>
    //                             Đối với các sản phẩm trả hàng liên quan đến chất
    //                             lượng thì thời hạn gửi yêu cầu trả trong vòng 30
    //                             ngày kể từ lúc đơn hàng được giao hàng thành
    //                             công.
    //                         </Text>
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.2. </Text>
    //                         Lý do trả hàng và hoàn tiền
    //                         {`\n\n`}
    //                         <Text>
    //                             <Text style={styles.descriptionBold}>a) </Text>
    //                             Khách hàng có thể yêu cầu trả hàng và hoàn tiền
    //                             trong các trường hợp sau:
    //                             {`\n\n`}
    //                             <Text>
    //                                 <Text style={styles.descriptionBold}>
    //                                     i.{' '}
    //                                 </Text>
    //                                 Hàng nhận được bị thiếu/sai/bể vỡ /khác mô
    //                                 tả/đã qua sử dụng.
    //                                 {`\n\n`}
    //                                 <Text style={styles.descriptionBold}>
    //                                     ii.{' '}
    //                                 </Text>
    //                                 Hàng được hoàn trả phải đảm bảo còn mới 100%
    //                                 chưa được sử dụng, còn nguyên nhãn mác,
    //                                 nguyên hộp có tem sản phẩm in mã QR và mã
    //                                 vạch serial number của ứng dụng Dentgo, phụ
    //                                 kiện và quà tặng kèm theo (nếu có). Ứng dụng
    //                                 Dentgo không đổi hàng đã sử dụng hoặc bao bì
    //                                 sản phẩm đã bị rách, viết, xóa…
    //                             </Text>
    //                         </Text>
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.3.</Text> Quy
    //                         trình trả hàng và hoàn tiền
    //                         {`\n`}
    //                         <Text>
    //                             <Text style={styles.descriptionBold}>
    //                                 Bước 1:{' '}
    //                             </Text>
    //                             Khách hàng yêu cầu trả hàng trên tài khoản hoặc
    //                             liên hệ Hotline chatbot của ứng dụng Dentgo để
    //                             yêu cầu việc trả sản phẩm, ứng dụng Dentgo sẽ
    //                             hướng dẫn bạn cách đổi/trả sản phẩm (nếu quá
    //                             trình đổi/trả sản phẩm của khách hợp lệ).
    //                             {`\n`}
    //                             <Text style={styles.descriptionBold}>
    //                                 Bước 2:{' '}
    //                             </Text>
    //                             Ứng dụng Dentgo sẽ liên hệ đơn vị vận chuyển để
    //                             đến thu hồi kiện hàng.
    //                             {`\n`}
    //                             <Text style={styles.descriptionBold}>
    //                                 {' '}
    //                                 Bước 3:{' '}
    //                             </Text>
    //                             Đơn vị vận chuyển sẽ đến thu hồi sản phẩm và
    //                             chuyển về ứng dụng Dentgo.
    //                             {`\n`}
    //                             <Text style={styles.descriptionBold}>
    //                                 {' '}
    //                                 Bước 4:{' '}
    //                             </Text>
    //                             Ứng dụng Dentgo nhận sản phẩm và kiểm tra sản
    //                             phẩm.
    //                             {`\n`}
    //                             <Text style={styles.descriptionBold}>
    //                                 Bước 5:{' '}
    //                             </Text>
    //                             Khách hàng nhận tiền hoàn lại.
    //                         </Text>
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.4. </Text>
    //                         Một số quy định về đóng gói hàng hóa khi khách hàng
    //                         gửi trả đơn hàng
    //                         {`\n\n`}
    //                         <Text>
    //                             <Text style={styles.descriptionBold}>a) </Text>
    //                             Đối với hàng hóa thông thường:
    //                             {`\n\n`}
    //                             <Text>
    //                                 <Text style={styles.descriptionBold}>
    //                                     i.{' '}
    //                                 </Text>
    //                                 Đặt đúng chiều sản phẩm, dán chặt nắp mở
    //                                 tránh tình trạng sản phẩm bị đổ hay rò rỉ ra
    //                                 ngoài thùng hàng.
    //                                 {`\n\n`}
    //                                 <Text style={styles.descriptionBold}>
    //                                     ii.{' '}
    //                                 </Text>
    //                                 Nếu sản phẩm có dấu hiệu bị đổ bể hay rò rỉ,
    //                                 bạn nên sử dụng bao bì nhựa để bọc bên
    //                                 ngoài.
    //                             </Text>
    //                             {`\n\n`}
    //                             <Text style={styles.descriptionBold}>b) </Text>
    //                             Lưu ý:
    //                             {`\n\n`}
    //                             <Text>
    //                                 <Text style={styles.descriptionBold}>
    //                                     i.{' '}
    //                                 </Text>
    //                                 Không dán băng keo trực tiếp lên hộp sản
    //                                 phẩm vì yêu cầu trả có thể sẽ bị từ chối nếu
    //                                 hộp sản phẩm bị hư hỏng.
    //                                 {`\n\n`}
    //                                 <Text style={styles.descriptionBold}>
    //                                     ii.{' '}
    //                                 </Text>
    //                                 Liên hệ Hotline chatbot của ứng dụng Dentgo
    //                                 trong khung giờ từ 08h00 đến 20h00 ngày làm
    //                                 việc, khi có bất cứ khó khăn xảy ra trong
    //                                 quá trình chuyển sản phẩm.
    //                             </Text>
    //                         </Text>
    //                     </Text>
    //                 </Text>
    //             </>
    //         ),
    //     },
    //     {
    //         title: 'Chính sách bảo trì - sửa chữa',
    //         description: (
    //             <>
    //                 <Text style={styles.description}>
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         1. Chính sách bảo trì – sửa chữa cho người sử dụng
    //                         dịch vụ ứng dụng Dentgo:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.1. </Text>
    //                         Đối với các sản phẩm là trang thiết bị và máy móc
    //                         nha khoa được đặt mua hàng từ ứng dụng Dentgo, bao
    //                         gồm các trang thiết bị (nhỏ, trung và lớn), ghế máy
    //                         nha khoa và thiết bị hỗ trợ kỹ thuật (được gọi chung
    //                         là “sản phẩm”), chính sách bảo hành thông thường
    //                         được áp dụng cho Người sử dụng từ 06 đến 24 tháng do
    //                         lỗi của Nhà sản xuất (tùy sản phẩm và nhà sản xuất)
    //                         hay theo quy định riêng của nhà sản xuất. Các lỗi
    //                         này được quy định trong Tài liệu hướng dẫn sử dụng
    //                         của nhà sản xuất.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.2. </Text>
    //                         Đối với các hư hỏng và sự cố trục trặc kỹ thuật của
    //                         sản phẩm phát sinh trong quá trình sử dụng và còn
    //                         trong thời hạn bảo hành theo điều khoản hợp đồng mua
    //                         bán quy định, Người sử dụng sẽ được sửa chữa và bảo
    //                         trì miễn phí.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.3. </Text>
    //                         Không bảo hành cho sản phẩm, trong các trường hợp hư
    //                         hỏng sau:
    //                         {`\n\n`}
    //                         <Text
    //                             style={[styles.descriptionBold, {fontSize: 14}]}
    //                         >
    //                             a){' '}
    //                         </Text>
    //                         Người sử dụng, bảo quản không đúng hướng dẫn kỹ
    //                         thuật của nhà sản xuất và Nhà cung cấp đã hướng dẫn
    //                         và chuyển giao.
    //                         {`\n\n`}
    //                         <Text
    //                             style={[styles.descriptionBold, {fontSize: 14}]}
    //                         >
    //                             b){' '}
    //                         </Text>
    //                         Những hư hỏng do tác động từ bên ngoài như rơi vỡ,
    //                         va vào vật cứng, vận chuyển, bị nhiễm nước hoặc độ
    //                         ẩm quá cao, động đất, cháy, sét đánh, ...
    //                         {`\n\n`}
    //                         <Text
    //                             style={[styles.descriptionBold, {fontSize: 14}]}
    //                         >
    //                             c){' '}
    //                         </Text>
    //                         Sự cố do nguồn điện bất ổn, chất hóa học, điện có
    //                         tần số và điện thế sai với thông số trên bản hướng
    //                         dẫn.
    //                         {`\n\n`}
    //                         <Text
    //                             style={[styles.descriptionBold, {fontSize: 14}]}
    //                         >
    //                             d){' '}
    //                         </Text>
    //                         Sản phẩm có các tem bảo hành đã bị bong tróc, hay bị
    //                         mất tem bảo hành cùng các vị trí seal kỹ thuật.
    //                         {`\n\n`}
    //                         <Text
    //                             style={[styles.descriptionBold, {fontSize: 14}]}
    //                         >
    //                             e){' '}
    //                         </Text>
    //                         Sản phẩm đã bị tháo hay can thiệp kỹ thuật từ cá
    //                         nhân hay đơn vị khác, không phải là nhân viên dịch
    //                         vụ kỹ thuật của Nhà cung cấp.
    //                         {`\n\n`}
    //                         <Text
    //                             style={[styles.descriptionBold, {fontSize: 14}]}
    //                         >
    //                             g){' '}
    //                         </Text>
    //                         Sản phẩm không chứng minh được chứng từ mua bán từ
    //                         Nhà cung cấp.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.4.</Text> Sau
    //                         thời hạn bảo hành theo điều khoản hợp đồng mua bán
    //                         quy định của sản phẩm, Người sử dụng phải thanh toán
    //                         100% chi phí sửa chữa – bảo trì của sản phẩm, theo
    //                         thời giá phụ kiện và phụ tùng liên quan tại thời
    //                         điểm yêu cầu sửa chữa. Chi phí sửa chữa được báo chỉ
    //                         có hiệu lực trong vòng 30 ngày tính từ ngày bắt đầu
    //                         báo giá.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.5.</Text>{' '}
    //                         Chính sách bào hành – sửa chữa này không được áp
    //                         dụng cho các sản phẩm là vật liệu, dụng cụ và vật tư
    //                         tiêu hao nha khoa được Người sử dụng đặt mua trên
    //                         ứng dụng Dentgo và từ Nhà cung cấp.
    //                     </Text>
    //                 </Text>
    //             </>
    //         ),
    //     },
    //     {
    //         title: 'Chính sách thanh toán',
    //         description: null,
    //     },
    //     {
    //         title: 'Chính sách giao nhận',
    //         description: (
    //             <>
    //                 <Text style={styles.description}>
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         1. Chính sách giao nhận cho người sử dụng dịch vụ
    //                         ứng dụng Dentgo:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.1. </Text>
    //                         Bằng cách sử dụng dịch vụ vận chuyển được hỗ trợ
    //                         trên trang ứng dụng Dentgo, bạn đã thừa nhận và đồng
    //                         ý với các yêu cầu, và/hoặc các Chính Sách, thực tiễn
    //                         áp dụng nêu trong Chính sách giao nhận này của Nhà
    //                         cung cấp.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.2. </Text>
    //                         Thông thường, sau khi nhận được thông tin đặt hàng,
    //                         ứng dụng Dentgo sẽ xử lý đơn hàng trong vòng 24h và
    //                         phản hồi lại thông tin cho khách hàng về việc thanh
    //                         toán và giao nhận. Thời gian giao hàng thường trong
    //                         khoảng từ 3-5 ngày kể từ ngày xác nhận đơn hàng hoặc
    //                         theo thỏa thuận với khách khi đặt hàng. Tuy nhiên,
    //                         cũng có trường hợp việc giao hàng kéo dài hơn nhưng
    //                         chỉ xảy ra trong những tình huống bất khả kháng như
    //                         sau:
    //                         {'\n\n'}
    //                         a) Đối tác vận chuyển/nhân viên công ty liên lạc với
    //                         khách hàng qua điện thoại không được.
    //                         {'\n\n'}
    //                         b) Địa chỉ giao hàng khách hàng cung cấp không chính
    //                         xác hoặc khó tìm.
    //                         {'\n\n'}
    //                         c) Số lượng đơn hàng của công ty tăng đột biến khiến
    //                         việc xử lý đơn hàng bị chậm.
    //                         {'\n\n'}
    //                         d) Bên cạnh đó những yếu tố khách quan từ thời tiết,
    //                         lịch bay đối với vận chuyển bằng đường hàng không,
    //                         thời gian bay, giờ kẹt xe, khu vực dịch… cũng là
    //                         những yếu tố ảnh hưởng đến thời gian chuyển phát..
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.3. </Text>
    //                         Trong trường hợp đối tác vận chuyển chậm hơn so với
    //                         thời gian dự kiến, ứng dụng Dentgo sẽ cố gắng liên
    //                         hệ với đối tác vận chuyển để đi đơn cho khách hàng
    //                         hoặc hỗ trợ chi phí vận chuyển tùy vào từng trường
    //                         hợp.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.4. </Text>
    //                         Thời gian giao hàng dự kiến:
    //                         {'\n\n'}
    //                         a) Hiện nay, thời gian giao hàng dự kiến của ứng
    //                         dụng Dentgo sẽ tùy thuộc vào từng khu vực như sau:
    //                         {'\n'}
    //                         i. TP. Hồ Chí Minh: Trong vòng 36h
    //                         {'\n'}
    //                         ii. Miền Tây: 1 - 2 ngày làm việc *{'\n'}
    //                         iii. Miền Trung: 3 - 4 ngày làm việc *{'\n'}
    //                         iv. Miền Bắc: 5 - 6 ngày làm việc *{'\n\n'}
    //                         b) Lưu ý:
    //                         {'\n'}
    //                         i. Đây là thời gian giao hàng dự kiến ở các tỉnh
    //                         thành ngoài TP.HCM. Sau khi xác nhận và nhận được
    //                         thanh toán, ứng dụng Dentgo sẽ giao hàng cho đơn vị
    //                         vận chuyển trong 48h.
    //                         {'\n'}
    //                         ii. Đôi khi, thời gian thực tế có thể chậm hơn từ
    //                         1-2 ngày hoặc nhiều hơn do các nguyên nhân khách
    //                         quan: dịch bệnh, thời tiết xấu, ... Mong quý khách
    //                         hàng kiên nhẫn và thông cảm.
    //                         {'\n'}
    //                         iii. Các lý do bất khả kháng liên quan đến thiên tai
    //                         và địch họa trong quá trình giao nhận đến nơi Người
    //                         sử dụng cư ngụ sẽ được miễn trừ trách nhiệm trong
    //                         chính sách giao nhận này theo thông lệ quốc tế.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.5. </Text>
    //                         Dịch vụ và phí giao hàng của ứng dụng Dentgo:
    //                         {'\n\n'}
    //                         a) Hiện tại, ứng dụng Dentgo có 2 hình thức giao
    //                         hàng là hình thức giao hàng tiêu chuẩn và hình thức
    //                         giao hàng nhanh.
    //                         {'\n'}
    //                         i. Giao hàng tiêu chuẩn:
    //                         {'\n'}- Hiện tại ứng dụng Dentgo đang miễn phí giao
    //                         hàng cho các hoá đơn tại TPHCM và các tỉnh thành tại
    //                         Việt Nam với thời gian giao hàng tiêu chuẩn.
    //                         {'\n\n'}
    //                         ii. Giao hàng nhanh:
    //                         {'\n'}- Hiện tại ứng dụng Dentgo đang tiến hành ra
    //                         mắt dịch vụ giao hàng nhanh, để nhằm đáp ứng tốt hơn
    //                         cho nhà thuốc trong thời điểm cạnh tranh.
    //                         {'\n\n'}
    //                         b) Điều kiện áp dụng:
    //                         {'\n'}
    //                         i. Nhà thuốc tại Thành phố Hồ Chí Minh.
    //                         {'\n'}
    //                         ii. Đơn hàng có giá trị tối đa 5.000.000
    //                         {'\n'}
    //                         iii. Phí dịch vụ 30.000.
    //                         {'\n\n'}
    //                         c) Các bước thực hiện:
    //                         {'\n'}
    //                         Bước 1: Sau khi đặt hàng như bình thường, trang
    //                         thanh toán sẽ thể hiện dịch vụ giao hàng để khách
    //                         chọn lựa.
    //                         {'\n'}
    //                         Bước 2: Sau khi chọn “Giao hàng nhanh”, hệ thống xác
    //                         nhận đơn và tiến hành xử lí giao hàng trong 24 giờ
    //                         tính từ lúc đơn được xác nhận, với bất kỳ sự thay
    //                         đổi nào nhân viên chăm sóc khách hàng sẽ liên hệ với
    //                         nhà thuốc.
    //                         {'\n'}
    //                         Bước 3: Nếu giá trị đơn hàng lớn hơn qui định, hệ
    //                         thống sẽ hiện thông báo sau đây để nhà thuốc có thể
    //                         dễ dàng chỉnh sửa.
    //                         {'\n\n'}
    //                         d) Chúng tôi cam kết giao hàng trong 24 giờ kể từ
    //                         khi đơn hàng được xác nhận (không bao gồm ngày nghỉ
    //                         lễ và thứ 7 (sau 16h00), chủ nhật).
    //                     </Text>
    //                 </Text>
    //             </>
    //         ),
    //     },
    //     {
    //         title: 'Chính sách khác',
    //         description: (
    //             <>
    //                 <Text style={styles.description}>
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         1. Điều khoản sửa đổi và ngưng cung cấp dịch vụ trên
    //                         trang ứng dụng Dentgo của Nhà cung cấp:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.1. </Text>
    //                         Nhà cung cấp liên tục thay đổi và cải thiện dịch vụ
    //                         ứng dụng Dentgo ngày một chất lượng hơn cho Người sử
    //                         dụng. Do đó, Nhà cung cấp có thể, cho dù có hoặc
    //                         không có thông báo, sửa đổi hoặc ngừng cung cấp dịch
    //                         vụ cho Người sử dụng vào bất kỳ thời điểm nào. Người
    //                         sử dụng đồng ý rằng Nhà cung cấp không có nghĩa vụ
    //                         dưới bất kỳ hình thức nào đối với Người sử dụng hoặc
    //                         bất kỳ bên thứ ba nào về việc điều chỉnh, tạm ngừng
    //                         hoặc ngừng cung cấp dịch vụ trên ứng dụng Dentgo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>1.2. </Text>
    //                         Nhà cung cấp có thể, tùy từng trường hợp cụ thể và
    //                         không cần báo trước, chấm dứt ngay lập tức điều
    //                         kiện, điều khoản được thiết lập theo thỏa thuận này
    //                         và chấm dứt quyền sử dụng dịch vụ ứng dụng Dentgo
    //                         của Người sử dụng. Nguyên nhân của việc chấm dứt này
    //                         bao gồm nhưng không giới hạn ở sự vi phạm hoặc vi
    //                         phạm được dự liệu đối với thỏa thuận hoặc các hướng
    //                         dẫn của chính quyền hoặc luật áp dụng khác; theo yêu
    //                         cầu bởi việc thực thi pháp luật hoặc bởi các cơ quan
    //                         có thẩm quyền khác; không tiếp tục hoặc thay đổi cơ
    //                         bản đối với dịch vụ ứng dụng Dentgo; các vấn đề
    //                         không mong muốn về kỹ thuật hoặc an ninh; tài khoản
    //                         không hoạt động trong thời gian dài; Nhà cung cấp có
    //                         cơ sở hợp lý để tin rằng Người sử dụng đang sử dụng
    //                         hoặc dự định sử dụng dịch vụ ứng dụng Dentgo để tham
    //                         gia các hoạt động lừa đảo hoặc bất hợp pháp; Người
    //                         sử dụng không thanh toán các khoản phí dịch vụ nào
    //                         mà Người sử dụng phải trả...
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         2. Điều khoản sửa đổi thỏa thuận của Nhà cung cấp:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.1. </Text>
    //                         Nhà cung cấp có thể (nhưng không là nghĩa vụ) sửa
    //                         đổi nội dung thỏa thuận khi xét thấy cần thiết và
    //                         phù hợp với quy định của pháp luật bất cứ lúc nào;
    //                         đồng thời cung cấp cho Người sử dụng các thông báo,
    //                         bao gồm cả các thông báo về các thay đổi liên quan
    //                         tới Thỏa thuận thông qua thư điện tử, thư thông
    //                         thường hoặc đăng trên ứng dụng Dentgo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>2.2. </Text>
    //                         Người sử dụng đồng ý rằng các thông báo bằng thư
    //                         điện tử hoặc thư thường đó, và việc hiển thị thông
    //                         báo và các đường liên kết tới các thông báo cho
    //                         Người sử dụng trên ứng dụng Dentgo sẽ được coi là
    //                         thông báo đầy đủ.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         3. Điều khoản giới hạn và miễn trách nhiệm pháp lý
    //                         của Nhà cung cấp:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.1. </Text>
    //                         Nhà cung cấp khẳng định, việc đăng tải nội dung,
    //                         chia sẻ các thông tin trên ứng dụng Dentgo hoàn toàn
    //                         xuất phát từ ý chí và quan điểm cá nhân của Người sử
    //                         dụng. Nhà cung cấp tạo môi trường cho Người sử dụng
    //                         giao lưu, chia sẻ thông tin với nhau nhưng không
    //                         chịu trách nhiệm với bất cứ thông tin không đúng
    //                         hoặc không chính xác nào trong các nội dung được
    //                         đăng tải bởi Người sử dụng.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.2. </Text>
    //                         Nhà cung cấp không chịu trách nhiệm về hậu quả có
    //                         liên quan trực tiếp hoặc gián tiếp đến những gì
    //                         Người sử dụng thực hiện trên ứng dụng Dentgo. Người
    //                         sử dụng có trách nhiệm đánh giá và chấp nhận tất cả
    //                         các nguy cơ liên quan đến việc sử dụng bất kỳ nội
    //                         dung nào trong bài viết hoặc bình luận bao gồm tính
    //                         chính xác, độ hoàn thiện, hoặc mức độ hữu ích của
    //                         các nội dung này.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.3. </Text>
    //                         Trong trường hợp có tranh chấp phát sinh từ hành
    //                         động, nội dung hoặc thông tin của Người sử dụng trên
    //                         ứng dụng Dentgo, Người sử dụng đồng ý giữ cho Nhà
    //                         cung cấp và các công ty mẹ, công ty con, các công ty
    //                         liên kết và các công ty liên quan, các tổ chức liên
    //                         kết, các viên chức, các đại diện, các đối tác, nhà
    //                         cung cấp, nhân viên của ứng dụng Dentgo, được miễn
    //                         trừ trách nhiệm đối với các yêu cầu bồi thường, bao
    //                         gồm các khoản phí luật sư hợp lý, của bất kỳ bên thứ
    //                         ba nào.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.4. </Text>
    //                         Người sử dụng dịch vụ phải hoàn toàn chịu trách
    //                         nhiệm pháp lý về tất cả các nội dung thông tin và
    //                         hình ảnh, video clip được đăng trên ứng dụng Dentgo.
    //                         Nhà cung cấp hoàn toàn không chịu trách nhiệm về
    //                         những hành vi vi phạm pháp luật của nội dung tin
    //                         đăng, hay các vi phạm về quyền tác giả, quyền sở hữu
    //                         trí tuệ liên quan đến nội dung, hình ảnh được đăng
    //                         tải trên ứng dụng Dentgo. Người sử dụng có hành vi
    //                         vi phạm phải bồi thường, và bồi hoàn cho Nhà cung
    //                         cấp toàn bộ các tổn thất, chi phí (bao gồm chi phí
    //                         luật sư và tòa án, nếu có) mà Nhà cung cấp có thể đã
    //                         phải gánh chịu do có hậu quả, tranh chấp phát sinh
    //                         từ bất kỳ vi phạm nào được hình thành do hành vi,
    //                         lỗi của Người sử dụng dịch vụ đó.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>3.5. </Text>
    //                         Nếu xảy ra bất kỳ khiếu nại, tranh chấp nào giữa
    //                         Người sử dụng với người có chủ quyền liên quan đến
    //                         nội dung đã đăng tải trên ứng dụng Dentgo thì Người
    //                         sử dụng đó phải chủ động giải quyết, dàn xếp với
    //                         người chủ quyền có liên quan, và tự chịu trách nhiệm
    //                         trong việc giải quyết khiếu nại, và phải chịu trách
    //                         nhiệm chi trả cho bất kỳ thiệt hại phát sinh do bản
    //                         quyền, thương hiệu, và hành vi xâm phạm sở hữu trí
    //                         tuệ, để đảm bảo hoạt động kinh doanh của Nhà cung
    //                         cấp không bị ảnh hưởng.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         4. Điều khoản sử dụng:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>4.1. </Text>
    //                         Thỏa thuận này được xây dựng để làm cơ sở ràng buộc
    //                         trách nhiệm của người sử dụng các Dịch vụ trên Ứng
    //                         dụng Dentgo, và qui định các điều kiện mà người sử
    //                         dụng Dịch vụ phải tuân thủ, và sẽ được áp dụng đối
    //                         với tất cả các đối tượng là cá nhân, tổ chức, doanh
    //                         nghiệp sử dụng dịch vụ trên Ứng dụng Dentgo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>4.2. </Text>
    //                         Thỏa thuận này có hiệu lực kể từ ngày Người sử dụng
    //                         đồng ý sử dụng dịch vụ ứng dụng Dentgo của Việt Đăng
    //                         bằng cách hoàn thành việc đăng ký tài khoản ứng dụng
    //                         Dentgo; làm cơ sở ràng buộc trách nhiệm của Người sử
    //                         dụng với Nhà cung cấp; quy định các điều kiện mà
    //                         Người sử dụng phải tuân thủ, và sẽ được áp dụng đối
    //                         với tất cả các đối tượng là cá nhân, tổ chức, doanh
    //                         nghiệp sử dụng dịch vụ trên ứng dụng Dentgo.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         <Text style={styles.descriptionBold}>4.3. </Text>
    //                         Thỏa thuận này hiệu lực áp dụng từ ngày dịch vụ ứng
    //                         dụng Dentgo của Nhà cung cấp được các cơ quan quản
    //                         lý nhà nước liên quan phê duyệt và cấp các giấy tờ
    //                         pháp lý liên quan.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text style={[styles.descriptionBold, {fontSize: 16}]}>
    //                         5. Điều khoản cam kết:
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         Công ty Cổ phần Trang thiết bị Y Nha khoa Việt Đăng,
    //                         Ứng dụng Dentgo, cùng các tổ chức, cá nhân, doanh
    //                         nghiệp sử dụng các dịch vụ được cung cấp trên Ứng
    //                         dụng Dentgo cam kết tuân thủ các quy định và các
    //                         điều khoản trong thỏa thuận này.
    //                     </Text>
    //                     {`\n`}
    //                     <Text>
    //                         Mọi sự vi phạm thỏa thuận này đều sẽ phải chịu trách
    //                         nhiệm trước Công ty Cổ phần Trang thiết bị Y Nha
    //                         khoa Việt Đăng và pháp luật Việt Nam.
    //                     </Text>
    //                     {`\n\n`}
    //                     <Text>
    //                         Mọi thông tin, liên lạc, trao đổi, xin gửi về:
    //                         {`\n`}
    //                         <Text>+ Doanh nghiệp: </Text>
    //                         <Text style={styles.descriptionBold}>
    //                             CÔNG TY CỔ PHẦN TRANG THIẾT BỊ Y NHA KHOA VIỆT
    //                             ĐĂNG {`\n`}
    //                         </Text>
    //                         <Text>+ Địa chỉ: </Text>
    //                         Số 17, Đường Sông Thương, Phường 2, Quận Tân Bình,
    //                         TP. Hồ Chí Minh, Việt Nam
    //                         {`\n`}
    //                         <Text>+ Email: </Text>
    //                         <Text style={styles.descriptionBold}>
    //                             Email: info@vietdangdental.com
    //                         </Text>
    //                         {`\n`}
    //                         Thỏa thuận này bao gồm 32 (ba mươi hai) trang, được
    //                         xem xét bởi Ban Tổng Giám Đốc và thông qua bởi Tổng
    //                         Giám Đốc Công ty Cổ Phần Trang Thiết bi Y Nha khoa
    //                         Việt Đăng.
    //                     </Text>
    //                 </Text>
    //             </>
    //         ),
    //     },
    // ]

    const DATA = [
        {
            title: 'Điều Khoản Giao Dịch Chung',
            description: (
                <>
                    <Text style={styles.description}>
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            1. Chính sách đổi trả, hoàn tiền
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Quý khách có thể thực hiện bảo hành khi sử dụng
                            dịch vụ trên website dentgo.vn của Công ty Cổ phần
                            Trang thiết bị Y Nha khoa Việt Đăng (gọi là{' '}
                            <Text
                                style={[styles.descriptionBold, {fontSize: 16}]}
                            >
                                “Công ty Việt Đăng”
                            </Text>
                            ).
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Quy trình bảo hành: Khi cần bảo hành, hỗ trợ dịch
                            vụ, khách hàng sẽ liên hệ với các trung tâm bảo
                            hành, hỗ trợ của chúng tôi. Các nhân viên chăm sóc
                            khách hàng của chúng tôi sẽ tư vấn hỗ trợ khách hàng
                            về quy trình bảo hành, hỗ trợ dịch vụ. Khi nhận được
                            thông tin bảo hành của dịch vụ mà khách hàng yêu
                            cầu, bộ phận kỹ thuật của Công ty Việt Đăng sẽ hỗ
                            trợ khắc phục sự cố cho khách hàng trong vòng 24h
                            qua điện thoại, email hoặc hỗ trợ trực tiếp qua
                            TeamViewer.
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Chúng tôi sẽ thực hiện các bước tiếp theo để kiểm
                            tra chất lượng dịch vụ và tiến hành bảo hành hoặc
                            hoàn tiền theo yêu cầu của quý khách.
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Chúng tôi sẽ hoàn trả tiền cho khách hàng theo
                            hình thức khách hàng thanh toán.
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Nếu khách hàng thanh toán qua chuyển khoản, chúng
                            tôi hoàn trả tiền theo tài khoản đã thanh toán đúng
                            bằng số tiền mà khách hàng mua dịch vụ đó.
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Nếu khách hàng thanh toán tại công ty, đề nghị
                            khách hàng đến công ty để nhận lại tiền. (Nhân viên
                            hỗ trợ sẽ liên hệ với khách hàng để đặt lịch hẹn).
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            2. Chính sách kiểm hàng
                        </Text>
                        {`\n\n`}
                        <Text>
                            Nhằm đảm bảo quyền lợi người tiêu dùng, nâng cao
                            chất lượng dịch vụ sau bán hàng, Công ty Việt Đăng
                            sẽ hỗ trợ Quý khách thực hiện đổi sản phẩm mới hoặc
                            trả lại sản phẩm, hoàn tiền hàng cho quý khách.
                            (Nhưng không hoàn lại phí vận chuyển hoặc lệ phí
                            giao hàng nếu có).
                        </Text>
                        {`\n\n`}
                        <Text style={styles.descriptionBold}>
                            a. Thời điểm kiểm hàng
                        </Text>
                        {`\n\n`}
                        <Text>
                            Công ty Việt Đăng chấp nhận cho khách hàng đồng kiểm
                            với nhân viên giao hàng tại thời điểm nhận hàng.
                        </Text>
                        {`\n\n`}
                        <Text>
                            Sau khi nhận hàng, khách hàng kiểm lại phát hiện
                            sai, có thể liên lạc với bộ phận chăm sóc khách hàng
                            để được hỗ trợ đổi trả. Lưu ý, quý khách quay video
                            lúc mở gói hàng để đối chiếu khi cần thiết.
                        </Text>
                        {`\n\n`}
                        <Text style={styles.descriptionBold}>
                            b. Phạm vi kiểm tra hàng hóa
                        </Text>
                        {`\n\n`}
                        <Text>
                            Khách hàng được kiểm tra đúng số lượng sản phẩm thực
                            nhận, đối chiếu, so sánh các sản phẩm nhận được đúng
                            với hình ảnh thực tế của sản phẩm đã đặt trên đơn
                            sau khi nhân viên Công ty Việt Đăng xác nhận. Tuyệt
                            đối không bóc, mở thử sản phẩm.
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            3. Quy định trả hàng
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Hàng giao không đúng chủng loại, mẫu mã như quý
                            khách đặt hàng.
                        </Text>
                        {`\n`}
                        <Text>
                            - Không đủ số lượng, không đủ bộ như trong đơn hàng.
                        </Text>
                        {`\n`}
                        <Text>
                            - Tình trạng bên ngoài bị ảnh hưởng như bong tróc,
                            bể vỡ xảy ra trong quá trình vận chuyển,…
                        </Text>
                        {`\n`}
                        <Text>
                            - Không đạt chất lượng như: quá hạn sử dụng, hết bảo
                            hành, không vận hành được. Hỏng hóc khách quan trong
                            phạm vi bảo hành của nhà cung cấp, nhà sản xuất,…
                            Thời gian giải quyết trả hàng tối đa trong vòng 24
                            tiếng, kể từ khi Đơn vị giao hàng xác nhận với khách
                            hàng. Nhận đủ sản phẩm + phụ kiện + giấy tờ liên
                            quan.
                        </Text>
                        {`\n\n`}
                        <Text style={styles.descriptionBold}>**Lưu ý:</Text>
                        {`\n\n`}
                        <Text>
                            Quý khách giữ lại toàn bộ giấy tờ khi giao dịch với
                            nhân viên của Công ty Việt Đăng để đối chiếu khi cần
                            thiết. Giữ sản phẩm mới 100% như ban đầu để được
                            hưởng chính sách 1 đổi 1 hoặc trả lại trong 3 ngày.
                            Quý khách vui lòng kiểm tra hàng hóa và ký nhận tình
                            trạng với nhân viên của Công ty Việt Đăng ngay khi
                            nhận được hàng. Khi phát hiện một trong các trường
                            hợp trên, quý khách có thể trao đổi trực tiếp với
                            nhân viên của Công ty Việt Đăng hoặc phản hồi cho
                            chúng tôi trong vòng 24 tiếng theo hotline Chăm Sóc
                            Khách Hàng: (028) 6292.2245.
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            4. Quy định đổi hàng
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Khi bên khách hàng phát hiện ra sai sót của sản
                            phẩm, khách hàng được phép yêu cầu bên A đổi lại sản
                            phẩm trong vòng 3 ngày kể từ ngày nhận hàng.
                        </Text>
                        {`\n`}
                        <Text>
                            - Sản phẩm được{' '}
                            <Text
                                style={[styles.descriptionBold, {fontSize: 16}]}
                            >
                                ĐỔI MỚI 100%
                            </Text>{' '}
                            ngay trong vòng 3 ngày kể từ ngày giao hàng nếu xảy
                            ra lỗi do nhà sản xuất, do giao sai hàng hóa, sản
                            phẩm còn nguyên hiện trạng mới 100% như ban đầu.
                            Công ty Việt Đăng sẽ giải quyết chỉ trong 5 phút
                            ngay sau khi xác nhận tình trạng sản phẩm với khách
                            hàng.
                        </Text>
                        {`\n`}
                        <Text>
                            -{' '}
                            <Text
                                style={[styles.descriptionBold, {fontSize: 16}]}
                            >
                                ĐỔI SẢN PHẨM KHÁC
                            </Text>{' '}
                            tương đương trong vòng 30 ngày đầu sử dụng nếu xảy
                            ra lỗi do nhà sản xuất mà kỹ thuật không thể khắc
                            phục ngay được. Sản phẩm còn nguyên hiện trạng mới
                            100% như ban đầu.
                        </Text>
                        {`\n`}
                        <Text>
                            - Sản phẩm được{' '}
                            <Text
                                style={[styles.descriptionBold, {fontSize: 16}]}
                            >
                                ĐỔI TƯƠNG ĐƯƠNG
                            </Text>{' '}
                            trong suốt thời gian bảo hành (theo quy định từ 12 –
                            24 – 36 tháng) khi sản phẩm bị hư hỏng do lỗi nhà
                            sản xuất, không thể bảo hành được, không có linh
                            kiện thay thế hoặc phải đợi linh kiện quá lâu. Công
                            ty Việt Đăng sẽ đổi ngay sản phẩm khác tương đương.
                        </Text>
                        {`\n`}
                        <Text>
                            - Đối với sản phẩm đặc biệt, đặc chủng mà không có
                            sản phẩm tương đương để đổi, phải đợi linh kiện hoặc
                            gửi đi nước ngoài để sửa chữa, Công ty Việt Đăng sẽ
                            cho mượn thiết bị khác để khách sử dụng.
                        </Text>
                        {`\n\n`}
                        <Text style={styles.descriptionBold}>**Lưu ý:</Text>
                        {`\n\n`}
                        <Text>
                            - Quý khách giữ lại toàn bộ giấy tờ khi giao dịch
                            với nhân viên của Công ty Việt Đăng để đối chiếu khi
                            cần thiết. Giữ sản phẩm mới 100% như ban đầu để được
                            hưởng chính sách 1 đổi 1 chỉ có tại Công ty Việt
                            Đăng.
                        </Text>
                        {`\n`}
                        <Text>
                            - Không chấp nhận đổi/trả hàng khi:
                            {`\n\t•`} Đối với nhà phân phối không có chứng từ,
                            hóa đơn mua hàng.
                            {`\n\t•`} Các thiết bị hao mòn, sản phẩm bị cắt rời,
                            bẻ gãy, làm mất bao bì, không đầy đủ phụ kiện.
                            {`\n\t•`} Các sản phẩm bị trầy xước, dơ bẩn, ố vàng
                            hoặc cháy nổ chip (sản phẩm phải còn nguyên vẹn 100%
                            theo tiêu chuẩn nhà sản xuất).
                            {`\n\t•`} Quý khách muốn thay đổi chủng loại, mẫu mã
                            nhưng không thông báo trước.
                            {`\n\t•`} Quý khách tự làm ảnh hưởng tình trạng bên
                            ngoài như rách bao bì, bong tróc, bể vỡ.
                            {`\n\t•`} Quý khách vận hành không đúng chỉ dẫn gây
                            hỏng hóc hàng hóa.
                            {`\n\t•`} Quý khách không thực hiện các quy định bảo
                            hành như gửi phiếu bảo hành đúng nơi, đúng thời gian
                            quy định.
                            {`\n\t•`} Quý khách đã kiểm tra và ký nhận tình
                            trạng hàng hóa nhưng không phản hồi trong vòng 24h
                            kể từ lúc nhận hàng.
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Việc đổi hàng, sửa chữa sẽ được thực hiện theo
                            đúng quy định của nhà cung cấp, nhà sản xuất hoặc
                            đơn vị bảo hành ủy quyền của nhà cung cấp, nhà sản
                            xuất.
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Mọi thắc mắc, khiếu nại về đổi hàng, bảo hành, quý
                            khách vui lòng liên hệ hotline (028) 6292.2245 để
                            được hỗ trợ tốt nhất.
                        </Text>
                        {`\n\n`}
                        <Text style={styles.descriptionBold}>
                            Chân thành cảm ơn sự tín nhiệm và hợp tác của quý
                            khách hàng.
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            5. Chính sách bảo hành đối với khách hàng là Đại lý
                        </Text>
                        {`\n\n`}
                        <Text style={styles.descriptionBold}>
                            a. Điều kiện được bảo hành
                        </Text>
                        {`\n`}
                        <Text>
                            - Sản phẩm hư hỏng được xác định do lỗi của nhà sản
                            xuất đối với từng nhãn hàng.
                            {`\n`}- Sản phẩm bị giao nhầm.
                            {`\n`}- Sản phẩm không thuộc trường hợp bị từ chối
                            bảo hành.
                            {`\n`}- Địa điểm tiếp nhận bảo hành: 17 Sông Thương,
                            Phường 2, Quận Tân Bình, Thành phố Hồ Chí Minh.
                        </Text>
                        {`\n\n`}
                        <Text style={styles.descriptionBold}>
                            b. Những trường hợp không được bảo hành
                        </Text>
                        {`\n`}
                        <Text>
                            - Hàng giả mạo, không do Công ty Việt Đăng phát
                            hành.
                            {`\n`}- Sản phẩm hư hỏng do thiên tai, hoả hoạn,
                            cháy nổ, thấm nước, rỉ sét, côn trùng phá hoại.
                            {`\n`}- Sản phẩm hư hỏng do người sử dụng gây ra như
                            biến dạng, rơi vỡ, trầy xước.
                        </Text>
                    </Text>
                </>
            ),
        },
        {
            title: 'Chính Sách Thanh Toán',
            description: (
                <>
                    <Text style={styles.description}>
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            Chính Sách Thanh Toán
                        </Text>
                        {`\n\n`}
                        <Text>
                            <Text
                                style={[styles.descriptionBold, {fontSize: 16}]}
                            >
                                1. Hình thức thanh toán khi mua hàng tại văn
                                phòng giao dịch Công ty Việt Đăng
                            </Text>
                            {`\n\n`}
                            <Text>
                                Phương thức Giao hàng – Trả tiền mặt chỉ áp dụng
                                đối với những khu vực chúng tôi hỗ trợ giao nhận
                                miễn phí hoặc trả tiền mua hàng trực tiếp tại
                                địa chỉ Chi nhánh/ Văn phòng đại diện của Công
                                ty Việt Đăng trên toàn quốc.
                            </Text>
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            2. Hình thức thanh toán trước
                        </Text>
                        {`\n\n`}
                        <Text>
                            Chuyển tiền, chuyển khoản, hoặc thanh toán trực tiếp
                            bằng tiền mặt tại văn phòng giao dịch của chúng tôi.
                            Hình thức chuyển tiền/chuyển khoản qua ngân hàng.
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            3. Hình thức chuyển tiền/chuyển khoản qua ngân hàng
                        </Text>
                        {`\n\n`}
                        <Text>
                            Áp dụng cho khách hàng ngoài khu vực hỗ trợ giao
                            nhận miễn phí hoặc khách hàng có nhu cầu sử dụng
                            phương thức thanh toán này.
                            {`\n\n`}
                            Thông tin chuyển khoản tại:
                            {`\n`}
                            &emsp;• Số tài khoản VND : 19133079809013 {`\n`}
                            &emsp;• Ngân hàng : Techcombank-CN Quang Trung{`\n`}
                            &emsp;• Tên : CÔNG TY CỔ PHẦN TRANG THIẾT BỊ Y NHA
                            KHOA VIỆT ĐĂNG
                            {`\n\n`}
                            CHÚNG TÔI SẼ TỪ CHỐI THANH TOÁN NẾU THÔNG TIN KHÔNG
                            NẰM TRONG CÁC TÀI KHOẢN Ở DANH MỤC TRÊN VÀ KHÔNG
                            CHỊU BẤT CỨ TRÁCH NHIỆM GÌ VỀ VIỆC QUÝ KHÁCH GIAO
                            DỊCH CHUYỂN TIỀN CHO ĐƠN VỊ CÁ NHÂN KHÁC THÔNG TIN
                            TRÊN.
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            4. Hình thức thanh toán trực tiếp bằng tiền mặt hoặc
                            thẻ (Thẻ Visa, Thẻ tín dụng…)
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Quý khách đến văn phòng giao dịch của Công ty Việt
                            Đăng để thực hiện thanh toán, nhân viên của chúng
                            tôi sẽ hướng dẫn quý khách. Quý khách chú ý khi
                            thanh toán phải có phiếu thu của Công ty, và có mộc
                            và chữ ký của người xuất hàng.
                            {`\n\n`}
                            <Text style={styles.descriptionBold}>
                                **Lưu ý:**
                            </Text>{' '}
                            Đơn hàng có giá trị từ 20 triệu đồng trở lên và muốn
                            xuất hóa đơn VAT thì bắt buộc phải chuyển khoản vào
                            tài khoản công ty. Vui lòng gọi cho nhân viên bán
                            hàng trước khi chuyển để được hướng dẫn thêm nếu
                            cần. Và chỉ chuyển tiền với số tài khoản trên để
                            giao dịch của quý khách được đảm bảo an toàn nhất.
                            {`\n\n`}- Trong trường hợp quý khách thanh toán bằng
                            thẻ Visa hoặc Master bằng cách cà thẻ tại Công ty
                            Việt Đăng, quý khách phải mang thẻ và phải đúng chủ
                            thẻ để lấy phiếu và ký nhận phiếu đã thanh toán.
                            (Hiện tại chưa áp dụng). Chúng tôi sẽ không chịu
                            trách nhiệm khi quý khách dùng thẻ của người khác để
                            thanh toán.
                            {`\n\n`}- Ngay sau khi kiểm tra và nhận được báo
                            “CÓ” từ Ngân hàng qua tài khoản công ty, chúng tôi
                            sẽ tiến hành xuất hàng và giao hàng cho quý khách
                            trong thời gian sớm nhất. Mọi thắc mắc, khiếu nại về
                            vấn đề đổi hàng, bảo hành hoặc hỗ trợ kỹ thuật, quý
                            khách vui lòng liên hệ số hotline (028) 6292.2245 để
                            được hỗ trợ tốt nhất!
                        </Text>
                    </Text>
                </>
            ),
        },
        {
            title: 'Chính Sách Bảo Mật Thông Tin',
            description: (
                <>
                    <Text style={styles.description}>
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            1. Mục đích và phạm vi thu thập thông tin
                        </Text>
                        {`\n\n`}
                        <Text>
                            - Web{' '}
                            <Text style={styles.descriptionBold}>
                                dentgo.vn
                            </Text>{' '}
                            không bán, chia sẻ hay trao đổi thông tin cá nhân
                            của khách hàng thu thập trên trang web cho một bên
                            thứ ba nào khác.
                            {`\n`}- Thông tin cá nhân thu thập được sẽ chỉ được
                            sử dụng để công ty cung cấp sản phẩm, dịch vụ đến
                            khách hàng.
                            {`\n`}- Khi bạn liên hệ đăng ký nhận thông tin, chat
                            với nhân viên, gửi bình luận và thực hiện nhập thông
                            tin để mua hàng, thông tin cá nhân mà web Công ty
                            Việt Đăng thu thập bao gồm: Họ và tên, Địa chỉ, Điện
                            thoại, Email…
                            {`\n`}- Ngoài thông tin cá nhân là các thông tin về
                            dịch vụ: Tên sản phẩm, Số lượng, Thời gian giao nhận
                            sản phẩm…
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            2. Phạm vi sử dụng thông tin
                        </Text>
                        {`\n\n`}
                        <Text>
                            Thông tin cá nhân thu thập được sẽ chỉ được web Công
                            ty Việt Đăng sử dụng trong nội bộ công ty và cho một
                            hoặc tất cả các mục đích sau đây:
                            {`\n`}
                            &emsp;• Hỗ trợ khách hàng
                            {`\n`}
                            &emsp;• Cung cấp thông tin liên quan đến dịch vụ
                            {`\n`}
                            &emsp;• Xử lý đơn đặt hàng và cung cấp dịch vụ và
                            thông tin qua trang web của chúng tôi theo yêu cầu
                            của bạn
                            {`\n`}
                            &emsp;• Chúng tôi có thể sẽ gửi thông tin sản phẩm,
                            dịch vụ mới, thông tin về các sự kiện sắp tới hoặc
                            thông tin tuyển dụng nếu Quý khách đăng ký nhận
                            email thông báo.
                            {`\n`}
                            &emsp;• Ngoài ra, chúng tôi sẽ sử dụng thông tin bạn
                            cung cấp để hỗ trợ quản lý tài khoản khách hàng; xác
                            nhận và thực hiện các giao dịch tài chính liên quan
                            đến các khoản thanh toán trực tuyến của bạn.
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            3. Thời gian lưu trữ thông tin
                        </Text>
                        {`\n\n`}
                        <Text>
                            Đối với thông tin cá nhân, web Công ty Việt Đăng chỉ
                            xóa đi dữ liệu này nếu khách hàng có yêu cầu, khách
                            hàng yêu cầu gửi mail về info@vietdangdental.com.
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            4. Những người hoặc tổ chức có thể được tiếp cận với
                            thông tin cá nhân
                        </Text>
                        {`\n\n`}
                        <Text>
                            Đối tượng được tiếp cận với thông tin cá nhân của
                            khách hàng thuộc một trong những trường hợp sau: Các
                            đối tác có ký hợp đồng thực hiện một phần dịch vụ
                            cho Công ty Việt Đăng. Các đối tác này sẽ nhận được
                            những thông tin theo thỏa thuận hợp đồng (có thể một
                            phần hoặc toàn bộ thông tin tùy theo điều khoản hợp
                            đồng) để tiến hành hỗ trợ người dùng sử dụng dịch vụ
                            do Công ty Việt Đăng cung cấp.
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            5. Địa chỉ của đơn vị thu thập và quản lý thông tin
                            cá nhân:
                        </Text>
                        {`\n\n`}
                        <Text>
                            <Text
                                style={[styles.descriptionBold, {fontSize: 16}]}
                            >
                                CÔNG TY CỔ PHẦN TRANG THIẾT BỊ Y NHA KHOA VIỆT
                                ĐĂNG{'\n'}
                            </Text>
                            Trụ sở chính: 17 Sông Thương, Phường 02, Quận Tân
                            Bình, Tp. Hồ Chí Minh{'\n'}
                            Email: info@vietdangdental.com{'\n'}
                            Điện thoại: (028) 6292 2245{'\n'}
                            Website: https://vietdangdental.com/
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            6. Phương tiện và công cụ để người dùng tiếp cận và
                            chỉnh sửa dữ liệu cá nhân của mình
                        </Text>
                        {`\n\n`}
                        <Text>
                            Web dentgo.vn không thu thập thông tin khách hàng
                            qua trang web. Thông tin cá nhân khách hàng được
                            thực hiện thu thập qua email liên hệ đặt mua sản
                            phẩm gửi về email của chúng tôi:
                            info@vietdangdental.com{'\n'}
                            hoặc số điện thoại liên hệ đặt mua sản phẩm gọi về
                            hotline (028) 6292.2245.{'\n'}
                            Bạn có thể liên hệ địa chỉ email cùng số điện thoại
                            trên để yêu cầu web Công ty Việt Đăng chỉnh sửa dữ
                            liệu cá nhân của mình.
                        </Text>
                    </Text>
                    <Text style={styles.description}>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            7. Cơ chế tiếp nhận và giải quyết khiếu nại của
                            người tiêu dùng liên quan đến việc thông tin cá nhân
                            bị sử dụng sai mục đích hoặc phạm vi đã thông báo
                        </Text>
                        {`\n\n`}
                        <Text>
                            Web dentgo.vn cam kết chỉ sử dụng các thông tin của
                            bạn vào các trường hợp sau:{'\n'}• Nâng cao chất
                            lượng dịch vụ cho khách hàng{'\n'}• Giải quyết các
                            tranh chấp, khiếu nại{'\n'}• Khi cơ quan pháp luật
                            có yêu cầu{'\n\n'}
                            Thông tin cá nhân của khách hàng được cam kết bảo
                            mật tuyệt đối theo chính sách bảo vệ thông tin cá
                            nhân.{'\n'}
                            Việc thu thập và sử dụng thông tin của mỗi thành
                            viên chỉ được thực hiện khi có sự đồng ý của khách
                            hàng đó trừ những trường hợp pháp luật có quy định
                            khác.{'\n'}
                            Không sử dụng, không chuyển giao, cung cấp hay tiết
                            lộ cho bên thứ 3 nào về thông tin cá nhân của khách
                            hàng khi không có sự cho phép đồng ý.{'\n\n'}
                            Trong trường hợp máy chủ lưu trữ thông tin bị hacker
                            tấn công dẫn đến mất mát dữ liệu cá nhân thành viên,
                            chúng tôi sẽ có trách nhiệm thông báo vụ việc cho cơ
                            quan chức năng điều tra xử lý kịp thời và thông báo
                            cho thành viên được biết.{'\n\n'}
                            Khi phát hiện thông tin cá nhân của mình bị sử dụng
                            sai mục đích hoặc phạm vi, khách hàng có quyền gọi
                            đến hotline (028) 6292.2245 hoặc email
                            info@vietdangdental.com với các thông tin, chứng cứ
                            liên quan tới việc này.{'\n\n'}
                            Chúng tôi cam kết sẽ phản hồi ngay lập tức trong
                            vòng 24 tiếng kể từ thời điểm nhận được khiếu nại để
                            cùng người dùng thống nhất phương án giải quyết.
                            {'\n\n'}
                            Chúng tôi không chịu trách nhiệm cũng như không giải
                            quyết mọi khiếu nại có liên quan đến quyền lợi của
                            Khách hàng đó nếu xét thấy tất cả thông tin cá nhân
                            của Khách hàng đó cung cấp khi mua hàng ban đầu là
                            không chính xác.
                        </Text>
                    </Text>
                </>
            ),
        },
        {
            title: `Chính Sách Kiểm Hàng`,
            description: (
                <>
                    <Text style={styles.description}>
                        <Text>
                            Công ty Việt Đăng luôn hướng tới việc cung cấp dịch
                            vụ giao hàng tốt nhất cho tất cả các đơn hàng của
                            bạn.
                        </Text>
                        {`\n\n`}
                        <Text>
                            • Sau khi Quý Khách đặt hàng thành công tại website
                            dentgo.vn, nhân viên Công ty Việt Đăng sẽ gọi điện
                            xác nhận đơn hàng, trong đó bao gồm nội dung chi
                            tiết đơn hàng đã đặt thành công.{'\n'}• Chúng tôi hỗ
                            trợ giao hàng toàn quốc với chính sách như sau:
                            {'\n\n'}• Trước khi nhận hàng và thanh toán, Quý
                            Khách được quyền kiểm tra sản phẩm. Không hỗ trợ thử
                            hàng.{'\n'}• Quý Khách vui lòng mở gói hàng kiểm tra
                            để đảm bảo đơn hàng được giao đúng mẫu mã, số lượng
                            như đơn hàng đã đặt. Không thử hay dùng thử sản
                            phẩm.{'\n'}• Sau khi đồng ý với món hàng được giao
                            đến, Quý Khách thanh toán với nhân viên giao hàng
                            (trường hợp đơn hàng được ship COD) và nhận hàng.
                            {'\n'}• Trường hợp Quý Khách không ưng ý với sản
                            phẩm, Quý Khách có thể từ chối nhận hàng. Tại đây,
                            Công ty Việt Đăng sẽ thu thêm chi phí hoàn hàng,
                            tương đương với phí ship của đơn hàng Quý khách đã
                            đặt.{'\n\n'}
                            **Lưu ý:**{'\n'}• Khi Quý Khách kiểm tra đơn hàng,
                            nhân viên giao nhận buộc phải đợi Quý Khách kiểm tra
                            hàng hóa bên trong gói hàng. Trường hợp nhân viên từ
                            chối cho Quý Khách kiểm tra hàng hóa, Quý Khách vui
                            lòng liên hệ với Công ty Việt Đăng qua hotline:
                            (028) 6292.2245 hoặc email: info@vietdangdental.com
                            để được hỗ trợ.{'\n\n'}• Công ty Việt Đăng sẽ không
                            chịu trách nhiệm về số lượng, mẫu mã cũng như lỗi
                            của sản phẩm, sau khi đơn hàng đã được giao hàng
                            thành công.{'\n\n'}• Quý Khách tránh dùng vật sắc
                            nhọn để mở gói hàng để tránh gây hư hỏng cho sản
                            phẩm bên trong. Đối với những trường hợp sản phẩm bị
                            hư hỏng do lỗi từ phía Khách hàng, Công ty Việt Đăng
                            rất tiếc không thể hỗ trợ Quý Khách đổi/ trả/ bảo
                            hành sản phẩm.
                        </Text>
                    </Text>
                </>
            ),
        },
        {
            title: 'Chính Sách Vận Chuyển, Giao Hàng',
            description: (
                <>
                    <Text style={styles.description}>
                        <Text>
                            Công ty Việt Đăng luôn hướng đến việc cung cấp dịch
                            vụ vận chuyển tốt nhất với mức phí cạnh tranh cho
                            tất cả các đơn hàng mà quý khách đặt với chúng tôi.
                            Chúng tôi hỗ trợ giao hàng trên toàn quốc áp dụng
                            cho khách mua hàng trên website, fanpage và hotline.
                        </Text>
                        {`\n\n`}
                        <Text>
                            • Công ty Việt Đăng kết hợp với các đơn vị giao nhận
                            hàng uy tín và đáng tin cậy hiện nay như: Grab, Giao
                            Hàng Nhanh, Giao Hàng Tiết Kiệm, Viettel Post và đội
                            ngũ giao hàng nội bộ, đảm bảo hàng hóa được giao
                            hàng trực tiếp đến tay quý khách trên phạm vi toàn
                            quốc.{'\n\n'}• Đơn hàng của Quý khách sẽ được liên
                            hệ giao tối đa trong 2 lần (trường hợp lần đầu giao
                            hàng không thành công, sẽ có nhân viên liên hệ để
                            sắp xếp lịch giao hàng lần 2 với Quý khách). Chúng
                            tôi sẽ cố gắng liên hệ lại trong 24 giờ làm việc
                            tiếp theo, trong trường hợp vẫn không thể liên lạc
                            lại được hoặc không nhận được bất kỳ phản hồi nào từ
                            phía Quý khách, đơn hàng sẽ không còn hiệu lực.
                            {'\n\n'}• Để kiểm tra thông tin hoặc tình trạng đơn
                            hàng của Quý khách, xin vui lòng hãy sử dụng mã số
                            đơn hàng đã được gửi trong thư xác nhận của quý
                            khách và kiểm tra với bộ phận chăm sóc khách hàng
                            hoặc hotline để được hỗ trợ kiểm tra thông tin.
                            {'\n\n'}• Sau khi đặt hàng thành công Quý Khách có
                            thể kiểm tra tình trạng, số lượng các sản phẩm trong
                            đơn đặt hàng. Quý khách tiếp tục lựa chọn các hình
                            thức thanh toán “Thanh toán trực tiếp khi nhận
                            hàng”, “Thanh toán qua tài khoản ngân hàng”…{'\n\n'}
                            • Đơn hàng sẽ được chuyển phát đến tận địa chỉ khách
                            hàng cung cấp thông qua công ty vận chuyển trung
                            gian với chính sách giao hàng cụ thể như sau:
                        </Text>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            1. Phí giao hàng tại cửa hàng
                        </Text>
                        {`\n\n`}
                        <Text>
                            • Công ty Việt Đăng áp dụng mức phí giao hàng theo
                            chi phí đã được ký với bên đối tác chịu trách nhiệm
                            vận chuyển, giao nhận cho tất cả các đơn hàng được
                            đặt thành công.{'\n\n'}• Đối với khách hàng ở các
                            Tỉnh, Thành phố có Chi nhánh/ Văn phòng đại diện của
                            công ty, chúng tôi sẽ tiến hành gửi giao hàng tận
                            nơi cho Khách hàng.{'\n\n'}• Phí ship sẽ dao động từ
                            22.000 đến 35.000 tùy khu vực.{'\n\n'}
                        </Text>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            2. Thời gian giao hàng
                        </Text>
                        {'\n\n'}
                        <Text>
                            • Đơn hàng ở các tỉnh thành khác: Thời gian là 3-5
                            ngày đối với khu vực trung tâm tỉnh thành phố, 3-7
                            ngày đối với khu vực ngoại thành, huyện, xã, thị
                            trấn…{'\n\n'}• Công ty Việt Đăng sẽ yêu cầu bên vận
                            chuyển hàng giao hàng cho khách hàng trong thời gian
                            thỏa thuận khi quý khách thực hiện đầy đủ các thủ
                            tục đặt hàng. Thời gian vận chuyển hàng thường mất
                            ít nhất 3 - 5 ngày làm việc (không tính thứ bảy, chủ
                            nhật hay các ngày lễ tết).{'\n\n'}
                            <Text style={styles.descriptionBold}>**Lưu ý:</Text>
                            {'\n\n'}• Công ty Việt Đăng bảo lưu quyền thay đổi
                            thời gian giao hàng mà không cần báo trước trong
                            trường hợp chịu ảnh hưởng của thiên tai hoặc các sự
                            kiện đặc biệt khác.{'\n\n'}• Đơn hàng của quý khách
                            sẽ được giao tối đa trong 2 lần (trường hợp lần đầu
                            giao hàng không thành công, sẽ có nhân viên liên hệ
                            để sắp xếp lịch giao hàng lần 2 với quý khách. Chúng
                            tôi sẽ cố gắng liên hệ lại trong 2 ngày làm việc
                            tiếp theo (qua tin nhắn hoặc gọi trực tiếp), trong
                            trường hợp vẫn không thể liên lạc lại được hoặc
                            không nhận được bất kỳ phản hồi nào từ phía quý
                            khách, đơn hàng sẽ không còn hiệu lực.{'\n\n'}•
                            Khách hàng khi nhận hàng chỉ được kiểm tra bể vỡ,
                            không bóc tem, dùng thử.{'\n\n'}• Để kiểm tra thông
                            tin hoặc tình trạng đơn hàng của quý khách, xin vui
                            lòng liên hệ với bộ phận Chăm sóc khách hàng.
                            {'\n\n'}• Khi hàng được chuyển giao đến quý khách,
                            xin vui lòng hoàn tất việc thanh toán và ký xác nhận
                            với nhân viên giao hàng trước, sau đó quý khách vui
                            lòng kiểm tra và quay video trước khi mở hàng và nếu
                            sản phẩm có bất kỳ lỗi hay khiếm khuyết nào. Xin quý
                            khách vui lòng giữ lại biên lai vận chuyển để kiểm
                            tra.{'\n\n'}• Phân định trách nhiệm của thương nhân,
                            tổ chức cung ứng dịch vụ logistics về cung cấp chứng
                            từ hàng hóa trong quá trình giao nhận.
                        </Text>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            3. Nghĩa vụ của bên vận chuyển
                        </Text>
                        {`\n\n`}
                        <Text>
                            • Bảo đảm vận chuyển tài sản đầy đủ, an toàn đến địa
                            điểm đã định, theo đúng thời hạn.{'\n\n'}• Giao tài
                            sản cho người có quyền nhận.{'\n\n'}• Chịu chi phí
                            liên quan đến việc chuyên chở tài sản, trừ trường
                            hợp có thỏa thuận khác.{'\n\n'}• Mua bảo hiểm trách
                            nhiệm dân sự theo quy định của pháp luật.{'\n\n'}•
                            Bồi thường thiệt hại cho bên thuê vận chuyển trong
                            trường hợp bên vận chuyển để mất, hư hỏng tài sản,
                            trừ trường hợp có thỏa thuận khác hoặc pháp luật có
                            quy định khác.{'\n\n'}
                        </Text>
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            4. Quyền của bên vận chuyển{'\n\n'}
                        </Text>
                        <Text>
                            • Kiểm tra sự xác thực của tài sản, của vận đơn hoặc
                            chứng từ vận chuyển tương đương khác.{'\n\n'}• Từ
                            chối vận chuyển tài sản không đúng với loại tài sản
                            đã thỏa thuận trong hợp đồng.{'\n\n'}• Yêu cầu bên
                            thuê vận chuyển thanh toán đủ cước phí vận chuyển
                            đúng thời hạn.
                            {'\n\n'}• Từ chối vận chuyển tài sản cấm giao dịch,
                            tài sản có tính chất nguy hiểm, độc hại, nếu bên vận
                            chuyển.{'\n\n'}
                        </Text>
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            5. Nghĩa vụ của bên thuê vận chuyển{'\n\n'}
                        </Text>
                        <Text>
                            • Trả đủ tiền cước phí vận chuyển cho bên vận chuyển
                            theo đúng thời hạn, phương thức đã thỏa thuận.
                            {'\n\n'}• Cung cấp thông tin cần thiết liên quan đến
                            tài sản vận chuyển để bảo đảm an toàn cho tài sản
                            vận chuyển.{'\n\n'}• Trông coi tài sản trên đường
                            vận chuyển, nếu có thỏa thuận. Trường hợp bên thuê
                            vận chuyển trông coi tài sản mà tài sản bị mất, hư
                            hỏng thì không được bồi thường.{'\n\n'}
                        </Text>
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            6. Quyền của bên thuê vận chuyển{'\n\n'}
                        </Text>
                        <Text>
                            • Yêu cầu bên vận chuyển chuyên chở tài sản đến đúng
                            địa điểm, thời điểm đã thỏa thuận.{'\n\n'}• Trực
                            tiếp hoặc chỉ định người thứ ba nhận lại tài sản đã
                            thuê vận chuyển.{'\n\n'}
                        </Text>
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            7. Trách nhiệm về trường hợp hàng bị hư hỏng do quá
                            trình vận chuyển{'\n\n'}
                        </Text>
                        <Text>
                            • Về việc cung cấp chứng từ hàng hóa trong quá trình
                            giao nhận.{'\n\n'}• Đối với hàng hóa bị hư hỏng do
                            quá trình vận chuyển dù là đơn hàng do chính cửa
                            hàng vận chuyển hay do bên thứ 3 vận chuyển thì
                            chúng tôi sẽ là bên đứng ra chịu trách nhiệm giải
                            quyết vấn đề cho khách hàng.
                            {'\n\n'}• Khách hàng có quyền từ chối nhận sản phẩm
                            và yêu cầu đổi trả theo quy định “đổi trả hoàn phí”
                            còn mọi vấn đề phát sinh chúng tôi sẽ làm việc lại
                            với đối tác vận chuyển để giải quyết đền bù cho đơn
                            hàng theo thỏa thuận hợp tác giữa công ty với đối
                            tác thứ 3 cung cấp dịch vụ vận chuyển.{'\n\n'}
                        </Text>
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            8. Phân định trách nhiệm của thương nhân, tổ chức
                            cung ứng dịch vụ logistics về cung cấp chứng từ hàng
                            hóa trong quá trình giao nhận.{'\n\n'}
                        </Text>
                        <Text>
                            • Tất cả các đơn hàng đều được đóng gói sẵn sàng
                            trước khi vận chuyển, được niêm phong bởi Công ty
                            Việt Đăng
                            {'\n\n'}• Đơn vị vận chuyển sẽ chỉ chịu trách nhiệm
                            vận chuyển hàng hóa theo nguyên tắc "nguyên đai,
                            nguyên kiện"{'\n\n'}• Trên bao bì tất cả các đơn
                            hàng đều có thông tin:{'\n\n'}• Thông tin Người
                            nhận, bao gồm: Tên người nhận, số điện thoại và địa
                            chỉ người nhận{'\n\n'}• Mã vận đơn của đơn hàng
                            {'\n\n'}• Để đảm bảo an toàn cho hàng hóa, Công ty
                            Việt Đăng sẽ gửi kèm hóa đơn tài chính hoặc phiếu
                            xuất kho hợp lệ của sản phẩm trong bưu kiện (nếu
                            có).{'\n\n'}• Hóa đơn tài chính hoặc phiếu xuất kho
                            là căn cứ hỗ trợ quá trình xử lý khiếu nại như: xác
                            định giá trị thị trường của hàng hóa, đảm bảo hàng
                            hóa lưu thông hợp lệ v.v..
                        </Text>
                    </Text>
                </>
            ),
        },
        {
            title: 'Chính Sách Bảo Mật Thông Tin Thanh Toán',
            description: (
                <>
                    <Text style={styles.description}>
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            Web dentgo.vn hiện đang:
                        </Text>
                        {`\n\n`}
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            1. Cam kết bảo mật
                        </Text>
                        {`\n\n`}
                        <Text>
                            • Hệ thống thanh toán thẻ được cung cấp bởi các đối
                            tác cổng thanh toán (“Đối Tác Cổng Thanh Toán”) đã
                            được cấp phép hoạt động hợp pháp tại Việt Nam.
                            {'\n\n'}• Các tiêu chuẩn bảo mật thanh toán thẻ tại
                            web Công ty Việt Đăng đảm bảo tuân thủ theo các tiêu
                            chuẩn bảo mật ngành.{'\n\n'}
                        </Text>
                        <Text style={[styles.descriptionBold, {fontSize: 16}]}>
                            2. Quy định bảo mật{'\n\n'}
                        </Text>
                        <Text>
                            • Chính sách giao dịch thanh toán bằng thẻ quốc tế
                            và thẻ nội địa (internet banking) đảm bảo tuân thủ
                            các tiêu chuẩn bảo mật của các Đối Tác Cổng Thanh
                            Toán gồm:{'\n\n'}• Thông tin tài chính của Khách
                            hàng sẽ được bảo vệ trong suốt quá trình giao dịch
                            bằng giao thức SSL (Secure Sockets Layer).{'\n\n'}•
                            Chứng nhận tiêu chuẩn bảo mật dữ liệu thông tin
                            thanh toán (PCI DSS) do Trustwave cung cấp.{'\n\n'}•
                            Mật khẩu sử dụng một lần (OTP) được gửi qua SMS để
                            đảm bảo việc truy cập tài khoản được xác thực.
                            {'\n\n'}• Tiêu chuẩn mã hóa MD5 128 bit.{'\n\n'}•
                            Các nguyên tắc và quy định bảo mật thông tin trong
                            ngành tài chính ngân hàng theo quy định của Ngân
                            hàng nhà nước Việt Nam.{'\n\n'}- Chính sách bảo mật
                            giao dịch trong thanh toán của web dentgo.vn áp dụng
                            với Khách hàng:{'\n\n'}• Công ty cung cấp tiện ích
                            lưu giữ token - chỉ lưu chuỗi đã được mã hóa bởi Đối
                            Tác Cổng Thanh Toán cung cấp cho Công ty. Công ty
                            không trực tiếp lưu trữ thông tin thẻ khách hàng.
                            Việc bảo mật thông tin thẻ thanh toán Khách hàng
                            được thực hiện bởi Đối Tác Cổng Thanh Toán đã được
                            cấp phép.{'\n\n'}• Đối với thẻ quốc tế: thông tin
                            thẻ thanh toán của Khách hàng mà có khả năng sử dụng
                            để xác lập giao dịch không được lưu trên hệ thống
                            của web dentgo.vn Đối Tác Cổng Thanh Toán sẽ lưu trữ
                            và bảo mật.{'\n\n'}• Đối với thẻ nội địa (internet
                            banking), Công ty chỉ lưu trữ mã đơn hàng, mã giao
                            dịch và tên ngân hàng. Công ty cam kết đảm bảo thực
                            hiện nghiêm túc các biện pháp bảo mật cần thiết cho
                            mọi hoạt động thanh toán thực hiện trên sàn giao
                            dịch thương mại điện tử web dentgo.vn.
                        </Text>
                    </Text>
                </>
            ),
        },
    ]
    return (
        <View style={styles.container}>
            <Header
                title="Điều khoản & Chính sách"
                onPressGoBack={() => {
                    rootNavigation.current?.goBack()
                }}
            />
            <FlatList
                data={DATA}
                renderItem={({item}) => (
                    <BaseTouchable
                        style={{
                            paddingHorizontal: 12,
                            paddingVertical: 10,
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                        }}
                        onPress={() => {
                            startFeature({
                                feature: 'DetailTermOfServiceScreen',
                                params: {
                                    title: item.title,
                                    description: item.description,
                                },
                            })
                        }}
                    >
                        <Text style={{fontSize: 14, fontWeight: '500'}}>
                            {item.title}
                        </Text>
                        <BaseIcon source={ic_arrow_right} size={24} />
                    </BaseTouchable>
                )}
                contentContainerStyle={styles.containerList}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    containerList: {
        flex: 1,
        gap: 10,
        marginTop: 12,
    },
    description: {
        fontSize: 14,
        color: '#454545',
        lineHeight: 21,
    },
    descriptionBold: {
        fontWeight: '600',
        color: '#000',
    },
})

export default TermOfServiceScreen
