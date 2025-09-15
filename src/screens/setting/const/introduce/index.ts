/**
 * @app DENTGO
 * @author KIENHT
 */
const MAP_LINK = {
    main: "https://maps.app.goo.gl/u5ARKxq57W1YBcT46", 
    hanoi: "https://maps.app.goo.gl/2tfgeJRzQeRPSkRN6",
    haiphong: "https://maps.app.goo.gl/RUFoUir7gGSFAaoGA",
    hue: "https://maps.app.goo.gl/N7mHpXGLRjyoDyjR7",
    danang: "https://maps.app.goo.gl/9T4KQwr1HPfutxu96",
    nghean: "https://maps.app.goo.gl/Bcc8ZTRBP45vGwmN8",
    thanhhoa: "https://maps.app.goo.gl/vtdqY7Tzo74CSgos6",
    nhatrang: "https://maps.app.goo.gl/TAxaiTL7samPxcdJ7",
    dongnai: "https://maps.app.goo.gl/oxxxiNSkkWf1xkkLA",
    daklak: "https://maps.app.goo.gl/F5sFCCh9pW8GwGfk6",
    cantho: "https://maps.app.goo.gl/Nrof2q4yPVSVfRgQ8"
}
interface HeadQuarterBranchOffice {
    id: number;
    name: string;
    phone: string;
    address: string;
    map?: string;
    isMain?: boolean;
}
const headQuarterAndBranchOffice: HeadQuarterBranchOffice[] = [
    {
        id: 1,
        name: 'Trụ sở chính',
        phone: '(028) 6292 2245',
        address: '17 Sông Thương, Phường 02, Quận Tân Bình, TP. Hồ Chí Minh',
        map: MAP_LINK.main,
        isMain: true,
    },
    {
        id: 2,
        name: 'Hà Nội',
        phone: '(024) 6650 8458',
        address: '45 Phố Nguyễn Hy Quang, Phường Ô Chợ Dừa, Quận Đống Đa',
        map: MAP_LINK.hanoi,
    },
    {
        id: 3,
        name: 'Hải Phòng',
        phone: '(022) 5883 0887',
        address: 'Tầng 06, Tòa Thành Đạt 03 - Số 04 Lê Thánh Tông, Quận Ngô Quyền',
        map: MAP_LINK.haiphong,
    },
    {
        id: 4,
        name: 'Huế',
        phone: '(+84) 909 808 474',
        address: 'Tầng 05, Toà nhà Techcombank - Số 24 Lý Thường Kiệt, Phường Vĩnh Ninh',
        map: MAP_LINK.hue,
    },
    {
        id: 5,
        name: 'Đà Nẵng',
        phone: '(023) 6355 1828',
        address: 'Tầng 07, Tòa nhà Sapphire - Số 203  Ông Ích Khiêm, Quận Hải Châu',
        map: MAP_LINK.danang,
    },
    {
        id: 6,
        name: 'Nghệ An',
        phone: '(+84) 862 201 196',
        address: 'Tầng 12, Toà Dầu khí Nghệ An - Số 7 Quang Trung, Phường Quang Trung, TP. Vinh',
        map: MAP_LINK.nghean,
    },
    {
        id: 7,
        name: 'Thanh Hóa',
        phone: '(+84) 862 201 196',
        address: 'Tầng 5, Số 9 Hạc Thành, P. Điện Biên, TP. Thanh Hoá',
        map: MAP_LINK.thanhhoa,
    },
    {
        id: 8,
        name: 'Nha Trang',
        phone: '(+84) 522 995 279',
        address: 'Tầng 07 Tòa nhà VCN - Đường A1, Vĩnh Điềm Trung, Xã Vĩnh Hiệp',
        map: MAP_LINK.nhatrang,
    },
    {
        id: 9,
        name: 'Biên Hoà',
        phone: '(+84) 396 090 124',
        address: 'Tầng 2, Tòa NK Building - Số 208D Đường Phạm Văn Thuận, Phường Tân Tiến',
        map: MAP_LINK.dongnai,
    },
    {
        id: 10,
        name: 'ĐắkLắk',
        phone: '(+84) 852 661 010',
        address: 'Tầng 2, Tòa Nhà Đất Tỷ - 198 Nguyễn Thị Minh Khai, Phường Thành Công,Tp. Buôn Ma Thuột',
        map: MAP_LINK.daklak,
    },
    {
        id: 11,
        name: 'Cần Thơ',
        phone: '(+84) 972 180 114',
        address: '46 Lý Thái Tổ, Phường Hưng Phú, Quận Cái Răng',
        map: MAP_LINK.cantho,
    },
]
interface AboutSectionData {
    id: number;
    title: string;
    description: string | string[];
}
const aboutSectionData: AboutSectionData[] = [
    {
        id: 1,
        title: '2000+',
        description: ['Dự án', 'thành công']
    },
    {
        id: 2,
        title: "250+",
        description: ["Đối tác & Cố vấn", " chuyên môn"]
    },
    {
        id: 3,
        title: '13',
        description: ['Văn phòng &', 'Chi nhánh']
    },
    {
        id: 4,
        title: '300+',
        description: 'Nhân viên'
    },
    {
        id: 5,
        title: 'Từ 2017',
        description: ['Chuyển đổi số', 'sáng tạo,','đổi mới liên tục']
    },
]
export const introduceConst = {
    headQuarterAndBranchOffice, 
    aboutSectionData, 
    MAP_LINK,
}