const DATA = [
    {
        title: 'Các điều khoản định nghĩa',
        description: `0.1. Nhà cung cấp ứng dụng mua sắm sản phẩm nha khoa Dentgo (sau đây gọi là “Nhà cung cấp”) là Công ty Cổ Phần Trang Thiết bi Y Nha khoa Việt Đăng, được thành lập và hoạt động hợp pháp theo quy định của pháp luật Việt Nam.\n
        0.2. Ứng dụng mua sắm sản phẩm nha khoa Dentgo (sau đây gọi là “Dentgo”) là nền tảng kỹ thuật và cơ sở hạ tầng để cung cấp dịch vụ đặt mua vật tư tiêu hao, dụng cụ, trang thiết bị  và các gói dịch vụ hỗ trợ – kỹ thuật liên quan các loại trong ngành Nha khoa (sau đây gọi là “các sản phẩm”) của Nhà cung cấp cho Người sử dụng.\n
        0.3. Người sử dụng ứng dụng Dentgo (sau đây gọi là “Người sử dụng”) là cá nhân hay đơn vị chuyên môn trong lãnh vực nha khoa sở hữu tài khoản hợp pháp để sử dụng các tính năng đặt – mua hàng và các dịch vụ hỗ trợ kỹ thuật trực tuyến trên ứng dụng Dentgo của Nhà cung cấp; đồng thời là người được hưởng lợi trực tiếp các giá trị gia tăng về công nghệ từ Nhà cung cấp dành riêng cho Khách hàng của mình.\n
        Theo quy định, Nhà cung cấp chỉ tạo, cấp và kích hoạt tài khoản cho Khách hàng đã có lịch sử giao dịch mua bán thực tế được để đặt – mua sản phẩm của Công ty trên ứng dụng Dentgo. Dựa vào sự xem xét, cân nhắc của Bộ phận kiểm duyệt nội dung của Ban Quản trị ứng dụng, các trao đổi trong quá trình báo giá hay nội dung của các đơn đặt - mua sản phẩm của Người sử dụng được hoặc không được phép đăng tải trên trang thông tin, trang ứng dụng Dentgo hay bất kỳ phương tiện truyền thông nào của Nhà cung cấp, trên cơ sở bảo mật nội dung kinh doanh, phạm vi thông tin trao đổi cho phép và phù hợp với lợi ích thương mại song phương giữa của Người sử dụng và Nhà cung cấp trên ứng dụng Dentgo; đồng thời phải tuân theo quy định tại Thỏa thuận này và pháp luật.\n
        0.4. Thông tin cá nhân là thông tin gắn với việc xác định danh tính của Người sử dụng, do Người sử dụng đồng ý cung cấp để tạo tài khoản đăng nhập hệ thống của ứng dụng Dentgo của Nhà cung cấp đã được dùng để giao dịch theo phương thức truyền thống trước đây.\n
        0.5. Thông tin riêng là thông tin mà Người sử dụng cung cấp trên ứng dụng Dentgo đại chúng khác (tài khoản Facebook, Zalo, …), hay các phương tiện thông tin liên lạc khác (điện thoại, hộp thư điện tử), hay mã các giấy tờ tùy thân (thẻ CCCD gắn chíp, hộ chiếu)  dưới hình thức không công khai hoặc chỉ công khai cho Ban quản trị, Bộ phận Chăm sóc Khách hàng và nhân viên kính doanh chăm sóc đã được xác định thông tin cá nhân cụ thể và do Nhà cung cấp phân công cụ thể.\n
        0.6. Thông tin công cộng là thông tin trên ứng dụng Dentgo do Nhà cung cấp hoặc Người sử dụng công khai cho tất cả những người sử dụng khác được biết mà không cần xác định thông tin cá nhân cụ thể của những Người sử dụng đó. Hiện tại, các thông tin này chỉ được đăng trên trang điện tử chính thức của Nhà cung cấp, bao gồm: thông tin sự kiện chuyên ngành, chương trình kinh doanh, hội thảo giới thiệu tính năng sản phẩm, chính sách kinh doanh, … không bao gồm các thông tin về giá cả.\n
        0.7. Ban quản trị Ứng dụng Dentgo là bộ phận trực thuộc Nhà cung cấp, chịu trách nhiệm quản lý hoạt động của trang ứng dụng Dentgo; giải quyết các trường hợp vi phạm, khiếu nại của Người sử dụng và các vấn đề khác liên quan trong quá trình quản lý hoạt động trang ứng dụng Dentgo.\n
        0.8. Bộ phận kiểm duyệt nội dung là bộ phận trực thuộc Nhà cung cấp, chịu trách nhiệm kiểm tra, phê duyệt nội dung các trao đổi về sản phẩm, các đơn đặt – mua sản phẩm, ghi chú trên đơn hàng và phản hồi do Người sử dụng cung cấp để đăng tải lên ứng dụng Dentgo ; đồng thời hỗ trợ Ban quản trị Ứng dụng Dentgo phát hiện và xử lý vi phạm trong quá trình hoạt động trang ứng dụng Dentgo.\n`,
    },
    {
        title: 'Quy định chung',
        description: `1. Quy định chung khi sử dụng ứng dụng Dentgo\n
        1.1. Người sử dụng phải đảm bảo các thông tin cá nhân (bao gồm họ và tên, tuổi, địa chỉ, email, số điện thoại liên hệ,…) mà bạn đang sử dụng và đã được cung cấp cho Bộ phận kiểm duyệt, Ban Quản trị mạng và Nhà cung cấp là trung thực, mới nhất, đầy đủ và chính xác về bản thân bạn. Đồng thời bạn luôn duy trì và cập nhật kịp thời dữ liệu đăng ký để bảo đảm rằng dữ liệu này là mới nhất, đầy đủ, trung thực và chính xác.\n
        1.2. Người sử dụng tự có trách nhiệm tự bảo vệ mật khẩu của bạn trên Ứng dụng Dentgo. Chúng tôi khuyến khích bạn nên dùng mật khẩu mang tính bảo mật cao (bao gồm chữ thường, chữ hoa, chữ số và ký hiệu cho phép).\n
        1.3. Người sử dụng đồng ý không tái bản, sao chụp, bán, bán lại hoặc lợi dụng vì các mục đích thương mại, bất kỳ Dịch vụ, tính năng, thông tin sản phẩm nào của Ứng dụng Dentgo (bao gồm cả tài khoản của bạn).\n
        1.4. Người sử dụng không truy cập hoặc sử dụng Dịch vụ hay tính năng ứng dụng Dentgo bằng các phương thức được tự động hóa (như harvesting bots, robot, gián điệp hoặc scraper) mà không có sự cho phép của chúng tôi.\n
        1.5. Nghiêm cấm sử dụng bất kỳ phần nào của ứng dụng Dentgo với mục đích thương mại hoặc nhân danh bất kỳ đối tác thứ ba nào nếu không được ứng dụng Dentgo cho phép bằng văn bản. Nếu vi phạm bất cứ điều nào trong điều kiện và điều khoản nêu tại thỏa thuận này, Ban Quản trị sẽ hủy tư cách thành viên trên ứng dụng Dentgo mà không cần báo trước và tiến hành các thủ tục khởi kiện về mặt pháp lý (nếu cần thiết). Những thông tin sản phẩm hiển thị trên Ứng dụng Dentgo là thông tin từ Người sử dụng dịch vụ trên Ứng dụng Dentgo cung cấp và tương tác lẫn nhau, mà không phải do Ứng dụng Dentgo soạn thảo. Một số dịch vụ và tính năng liên quan có thể chỉ hiển thị khi đã đăng kí.\n
        1.6. Khi Người sử dụng đồng ý đăng kí tư cách thành viên để truy cập sử dụng các dịch vụ hoặc tính năng liên quan trên Ứng dụng Dentgo, thành viên phải cung cấp thông tin xác thực về bản thân và phải cập nhật nếu có bất kỳ thay đổi nào. Mỗi người sử dụng Ứng dụng Dentgo phải có trách nhiệm giữ bí mật mật khẩu và các thông tin định danh tài khoản. Chủ tài khoản phải hoàn toàn chịu trách nhiệm cho mọi hoạt động được thực hiện dưới tên tài khoản và mật khẩu đã đăng kí.\n
        1.7. Thành viên phải thông báo cho Ban quản trị Ứng dụng Dentgo biết khi tài khoản và mật khẩu bị truy cập trái phép. Công ty và Ứng dụng Dentgo không chịu bất kỳ trách nhiệm nào, dù trực tiếp hay gián tiếp, đối với những thiệt hại hoặc mất mát gây ra do thành viên không tuân thủ các quy định tại thỏa thuận. Trong suốt quá trình đăng ký, thành viên đồng ý nhận email quảng cáo từ Ứng dụng Dentgo. Sau đó, nếu không muốn tiếp tục nhận mail, thành viên có thể từ chối bằng cách nhấp vào đường link được thông báo trên Ứng dụng Dentgo.\n
        1.8. Ứng dụng Dentgo có quyền thay đổi, chỉnh sửa, thêm hoặc lược bỏ bất kỳ phần nào trong thỏa thuận này, vào bất cứ lúc nào. Các thay đổi có hiệu lực ngay khi được đăng trên trang web mà không cần thông báo trước. Vui lòng kiểm tra các điều kiện này để cập nhật các thay đổi. Và khi bạn tiếp tục sử dụng trang web sau khi các thay đổi về điều khoản và điều kiện được đăng tải, có nghĩa là bạn chấp nhận với những thay đổi đó.\n
        1.9. Trước khi sử dụng Ứng dụng Dentgo, bao gồm nhưng không giới hạn việc sử dụng các dịch vụ hay công cụ trên website, Người sử dụng và thành viên phải đồng ý với các điều khoản và điều kiện cụ thể được qui định tại trang web, và được dẫn chiếu ví dụ như nêu tại phần Quy định chung này. Trong trường hợp Người sử dụng có bất kỳ thắc mắc nào về những điều khoản và điều kiện này, vui lòng liên hệ trực tiếp với đôi ngũ Ban quản trị, và đội ngũ chăm sóc khách hàng của Ứng dụng Dentgo. Mục tiêu của bản thỏa thuận này là để tạo ra một hành lang chung và đề ra sự chấp nhận các điều khoản và điều kiện giữa Ứng dụng Dentgo và người sử dụng.\n
        1.10. Người sử dụng được tự do trao đổi, chia sẻ, cung cấp thông tin về chất lượng sản phẩm của Nhà cung cấp, trừ các nội dung cấm trao đổi, chia sẻ trên ứng dụng Dentgo được nêu trong Điều 2 Phần 1 Thỏa thuận này.`,
    },
    {
        title: 'Chính sách bảo mật',
        description: `1. Cảnh báo về các rủi ro khi lưu trữ, trao đổi, chia sẻ thông tin trên ứng dụng Dentgo\n
        1.1. Nhà cung cấp cho phép Người sử dụng đăng tải, lưu trữ, gửi hoặc nhận nội dung (từ bài viết hoặc bình luận), bao gồm các hình ảnh, clip trên ứng dụng Dentgo. Tuy nhiên, Nhà cung cấp không đảm bảo những thông tin do Người sử dụng tải lên, lưu trữ, chia sẻ trên ứng dụng Dentgo là chính xác, an toàn và không chứa đựng các rủi ro về an toàn thông tin.\n
        1.2. Trên website của ứng dụng Dentgo có thể xuất hiện link website, hoặc biểu tượng website khác, những website này có thể không thuộc kiểm soát hoặc sở hữu của Nhà cung cấp. Việc truy cập tới các trang khác này hoàn toàn có thể gặp rủi ro, nguy hiểm. Người sử dụng hoàn toàn chịu trách nhiệm rủi ro khi sử dụng website liên kết này. Nhà cung cấp sẽ không chịu trách nhiệm về nội dung của bất kỳ website hoặc điểm đến nào mà Người sử dụng đã truy cập, sử dụng đường link, liên kết hiện trên ứng dụng Dentgo.\n
        1.3. Người sử dụng phải đảm bảo các nội dung được đăng tải lên ứng dụng Dentgo đều không vi phạm luật sở hữu trí tuệ của Việt Nam và quốc tế. Sử dụng dịch vụ của ứng dụng Dentgo không có nghĩa là Người sử dụng có bản quyền sử dụng những nội dung mà người sử dụng truy cập được. Người sử dụng không được sử dụng những nội dung không phải của mình trên ứng dụng Dentgo nếu không xin phép chủ sở hữu hợp pháp hoặc thực hiện các thủ tục khác theo luật định.`,
    },
    {
        title: `Chính sách đổi trả/hoàn tiền`,
        description: `1. Chính sách đổi trả/ hoàn tiền của người sử dụng dịch vụ ứng dụng Dentgo\n
        1.1. Thời gian yêu cầu trả hàng và hoàn tiền:
        a) Khách hàng có thể gửi yêu cầu trả hàng trong vòng 7 ngày kể từ lúc đơn hàng được giao hàng thành công.
        b) Đối với các sản phẩm đông lạnh (trừ trường hợp chưa nhận được hàng), khách hàng cần gửi yêu cầu trả trong vòng 24 giờ kể từ lúc đơn hàng được giao hàng thành công.
        c) Đối với các sản phẩm trả hàng liên quan đến chất lượng thì thời hạn gửi yêu cầu trả trong vòng 30 ngày kể từ lúc đơn hàng được giao hàng thành công.\n
        1.2. Lý do trả hàng và hoàn tiền
        a) Khách hàng có thể yêu cầu trả hàng và hoàn tiền trong các trường hợp sau:
        i. Hàng nhận được bị thiếu/sai/bể vỡ /khác mô tả/đã qua sử dụng.
        ii. Hàng được hoàn trả phải đảm bảo còn mới 100% chưa được sử dụng, còn nguyên nhãn mác, nguyên hộp có tem sản phẩm in mã QR và mã vạch serial number của ứng dụng Dentgo, phụ kiện và quà tặng kèm theo (nếu có). ứng dụng Dentgo không đổi hàng đã sử dụng hoặc bao bì sản phẩm đã bị rách, viết, xóa
        b) Bằng chứng cần cung cấp:
        i. Khách hàng cần cung cấp hình ảnh hoặc video thể hiện rõ tình trạng sản phẩm nhận được.
        ii. ứng dụng Dentgo có thể yêu cầu bổ sung bằng chứng nếu: Bằng chứng khách hàng cung cấp bị mờ, nhòe, không thể hiện được tình trạng sản phẩm nhận được.
        c) Tình trạng của hàng trả lại:
        i. Sau khi đã gửi yêu cầu Trả hàng/Hoàn tiền, nếu ứng dụng Dentgo đồng ý cho bạn trả hàng, bạn cần gửi trả hàng về ứng dụng Dentgo theo hướng dẫn của nhân viên chăm sóc khách hàng.
        ii. Để hạn chế các rắc rối phát sinh liên quan đến trả hàng, bạn lưu ý`,
    },
    {
        title: 'Chính sách bảo trì - sửa chữa',
        description: `1. Chính sách bảo trì – sửa chữa cho người sử dụng dịch vụ ứng dụng Dentgo\n
        1.1. Đối với các sản phẩm là trang thiết bị và máy móc nha khoa được đặt mua hàng từ ứng dụng Dentgo, bao gồm các trang thiết bị (nhỏ, trung và lớn), ghế máy nha khoa và thiết bị hỗ trợ kỹ thuật (được gọi chung là “sản phẩm”), chính sách bảo hành thông thường được áp dụng cho Người sử dụng từ 06 đến 24 tháng do lỗi của Nhà sản xuất (tùy sản phẩm và nhà sản xuất) hay theo quy định riêng của nhà sản xuất. Các lỗi này được quy định trong Tài liệu hướng dẫn sử dụng của nhà sản xuất.
        1.2. Đối với các hư hỏng và sự cố trục trặc kỹ thuật của sản phẩm phát sinh trong quá trình sử dụng và còn trong thời hạn bảo hành theo điều khoản hợp đồng mua bán quy định, Người sử dụng sẽ được sửa chữa và bảo trì miễn phí.\n
        1.3. Không bảo hành cho sản phẩm, trong các trường hợp hư hỏng sau:
        a) Người sử dụng, bảo quản không đúng hướng dẫn kỹ thuật của nhà sản xuất và Nhà cung cấp đã hướng dẫn và chuyển giao.
        b) Những hư hỏng do tác động từ bên ngoài như rơi vỡ, va vào vật cứng, vận chuyển, bị nhiễm nước hoặc độ ẩm quá cao, động đất, cháy, sét đánh, ...
        c) Sự cố do nguồn điện bất ổn, chất hóa học, điện có tần số và điện thế sai với thông số trên bản hướng dẫn.
        d) Sản phẩm có các tem bảo hành đã bị bong tróc, hay bị mất tem bảo hành cùng các vị trí seal kỹ thuật.
        e) Sản phẩm đã bị tháo hay can thiệp kỹ thuật từ cá nhân hay đơn vị khác, không phải là nhân viên dịch vụ kỹ thuật của Nhà cung cấp.
        g) Sản phẩm không chứng minh được chứng từ mua bán từ Nhà cung cấp.`,
    },
    {
        title: 'Chính sách thanh toán',
        description: ``,
    },
    {
        title: 'Chính sách giao nhận',
        description: `1. Chính sách giao nhận cho người sử dụng dịch vụ ứng dụng Dentgo\n
        1.1. Bằng cách sử dụng dịch vụ vận chuyển được hỗ trợ trên trang ứng dụng Dentgo, bạn đã thừa nhận và đồng ý với các yêu cầu, và/hoặc các Chính Sách, thực tiễn áp dụng nêu trong Chính sách giao nhận này của Nhà cung cấp.\n
        1.2. Thông thường, sau khi nhận được thông tin đặt hàng, ứng dụng Dentgo sẽ xử lý đơn hàng trong vòng 24h và phản hồi lại thông tin cho khách hàng về việc thanh toán và giao nhận. Thời gian giao hàng thường trong khoảng từ 3-5 ngày kể từ ngày xác nhận đơn hàng hoặc theo thỏa thuận với khách khi đặt hàng. Tuy nhiên, cũng có trường hợp việc giao hàng kéo dài hơn nhưng chỉ xảy ra trong những tình huống bất khả kháng như sau:
        a) Đối tác vận chuyển/nhân viên công ty liên lạc với khách hàng qua điện thoại không được.
        b) Địa chỉ giao hàng khách hàng cung cấp không chính xác hoặc khó tìm.
        c) Số lượng đơn hàng của công ty tăng đột biến khiến việc xử lý đơn hàng bị chậm.
        d) Bên cạnh đó những yếu tố khách quan từ thời tiết, lịch bay đối với vận chuyển bằng đường hàng không, thời gian bay, giờ kẹt xe, khu vực dịch… cũng là những yếu tố ảnh hưởng đến thời gian chuyển phát..\n
        1.3. Trong trường hợp đối tác vận chuyển chậm hơn so với thời gian dự kiến ứng dụng Dentgo sẽ cố gắng liên hệ với đối tác vận chuyển để đi đơn cho khách hàng hoặc hỗ trợ chi phí vận chuyển tùy vào từng trường hợp.`,
    },
    {
        title: 'Chính sách khác',
        description: `1. Điều khoản sửa đổi và ngưng cung cấp dịch vụ trên trang ứng dụng Dentgo của Nhà cung cấp:\n
1.1. Nhà cung cấp liên tục thay đổi và cải thiện dịch vụ ứng dụng Dentgo ngày một chất lượng hơn cho Người sử dụng. Do đó, Nhà cung cấp có thể, cho dù có hoặc không có thông báo, sửa đổi hoặc ngừng cung cấp dịch vụ cho Người sử dụng vào bất kỳ thời điểm nào. Người sử dụng đồng ý rằng Nhà cung cấp không có nghĩa vụ dưới bất kỳ hình thức nào đối với Người sử dụng hoặc bất kỳ bên thứ ba nào về việc điều chỉnh, tạm ngừng hoặc ngừng cung cấp dịch vụ trên ứng dụng Dentgo.\n
1.2. Nhà cung cấp có thể, tùy từng trường hợp cụ thể và không cần báo trước, chấm dứt ngay lập tức điều kiện, điều khoản được thiết lập theo thoả thuận này và chấm dứt quyền sử dụng dịch vụ ứng dụng Dentgo của Người sử dụng.
Nguyên nhân của việc chấm dứt này bao gồm nhưng không giới hạn ở sự vi phạm hoặc vi phạm được dự liệu đối với thỏa thuận hoặc các hướng dẫn của chính quyền hoặc luật áp dụng khác; theo yêu cầu bởi việc thực thi pháp luật hoặc bởi các cơ quan có thẩm quyền khác; không tiếp tục hoặc thay đổi cơ bản đối với dịch vụ ứng dụng Dentgo; các vấn đề không mong muốn về kỹ thuật hoặc an ninh; tài khoản không hoạt`,
    },
]
