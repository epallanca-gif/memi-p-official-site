import { getStore } from "@netlify/blobs";
const uploadKey = track => track.key === "all-i-want-for-christmas-is-you.wav" ? track.key + "-" + track.hash : track.key;
const CHUNK_SIZE = 2097152;
const CHUNK_HASHES = {
  "all-i-want-for-christmas-is-you.wav": [
    "069303739346ba15944eadf46b1bea3976c363fd991a8a65821ea7699ece4971",
    "0eaa206bfd648e9f17d14027ebf8d25e37c90fa1ba52ab036a1fdcffbd80a5be",
    "315f1a4ddcee01f474f4b63ea06ac0b8ce38ecdfb2ce90589e24fe441dfbd4dd",
    "85608582990c976d41e12b91edf6e4a0c78799041176e9ef32f25ae4709244d8",
    "c1e523897cc6204adacdfe038cd9b8e073a8a0284b871653405c11b2b476df70",
    "02ebdb9c38b7098ccf99ba177754b7c4f93bcd811bdc286d7032aa9d3b54195c",
    "85894167d4c90b1f473478202699b9e8518c13fcc1b4ae7d9129ecb97a4473e9",
    "3b43dbc0d4a12f279a75a4f4579ed1a42eb7a33d35f3588075187d53f4871f6f",
    "45a344bf0505380f95da5f60e3769b9e319768424efeb515e899f4ec5e8b0edb",
    "e47f7643c693728da40d69ba41ac7ed89ce45ee327f86f9db0c7a040cf59988b",
    "4508c2749b5e95de39c8217ddcea675674da7e158c00d221d454e161d9f21af5",
    "5037edef4086eb5dbb5bded50433c02ad1fc3a76f014e28462f4f487c08f8e28",
    "90090757c3bba3110493c30be797708ab6135f51c6a163c9a6ef157548679046",
    "6e19ff2ea5653530bb16b67e786197a41f0d1113483b6ce5f6cfcfe9afa6bd21",
    "df7ba404cd5765e469e7060cd2731a61665c2eb0f2d720d469eb1678fa4fcb41",
    "baea80c859847c24dc7d922bc62778d855b1620068f737df0424c4f9490df99d",
    "2aa9ff7755e7ec4a812493851786d10eb552cb8d6fd3a672b1c5eb190c9fc07c",
    "ffd08603e6bbb781d3043e4e9bd788a3bb39da23d1d8c906f2d7727364ecad12",
    "e7e71aad00c02580e150ba278b45c8788ad00d90145908f92c593d1585b82005",
    "224ded880d6c33afad25f071d54ea9021db7647c7f78ff723a2d37c3fe090d07",
    "0cbd10942c2d811dd906d33fad77f7636eaacec5ad3fb2bc61753536a2d0ee14",
    "fd8fadbf7ec7f680d49de0680898b748905a95ddb07a65f72e9358b4d3d53238",
    "3cd67d260f21644e7823b5241ed67e9218713d7276506ad2195e29caa44657b9",
    "9f8117930e9502ff41c2013e7736dbce198a865d2623676bed022aead55d6494",
    "6918bf1cc1dcad357cf56a9d426f99612be1930899c43bd4dcb8afdd02e57bff",
    "2fc96062501101f4b1f96dc61f3b73ed929bc3e6d6a76289f11b6d42af2159bb",
    "42ca52adabfc04bc85c36d0226a4dc653ad99ee9059a80bf9b3bdc1416bdb767",
    "958c67cedec4958fdf41fb906a7f92e5dfc41e6694064fb43995dda632d7f6c9",
    "a56faca5411c458e0978b1f8c8074eb40bee74dd5eac4d73860c492af97c571e",
    "a59fa326a97c83210cc9726dec87bfc2c024a75fab3378b38adec423023c16ee",
    "e7dc2a9af82fcd8264f8fb2953cd5021c3ed7a51f8e67680e539a2fd4876275a",
    "36b7bdca0aecf713471cf3a4c229b299f4903ce5433392f23e1653cf8079d06c",
    "9cc739575da71c31a1de09236ee011d44b2b08759b5f04f1a54d4a759566e451",
    "5b68fa3c781455121181722689f4b34af1b993f88d6af01cfb547d217a34b61e",
    "4e279783ef225e5ad7b23cd54e3e55b65198ddb7d5d4c1e9b5fba546082b6f17",
    "ca6235718ef145a721356c72b86c4f2bcab702ab5bbb554acdf2ce3ae1e246b6",
    "cfae42e0c8a36d0f464b47cd6c9d5c644d19aca3fe7c0e7ea275add52fbff791",
    "ed270c968619ab387623093cba0d2fd50412c40f32bd9079a0dc1fcc6d656343",
    "85397fef5afffe2ae0e6b70fcade17081c3bf184455baab7a1c21b8452ed517d",
    "153c4f4c2a717cf413946659c5ffede1d958638c3e0fe14235416735d40a2c89",
    "3906aa48cff09c17bf336acbba89ad69374303fe6e1c040d1bab4d463c416cc9",
    "0fce4e9aa4a0feef94f07682b567b091570f91aab31e05f0fdd4d461bfde7890"
  ],
  "the-light.wav": [
    "59a552dc6e0547371a87cd936ae732bfe3739927a484f80cb6dc37d8ee0d3d62",
    "eeab65fc163e46e44c646e58fb43d652db4c2b36574b8f61215c296aeae58d4a",
    "b2bfcac3ef3f2efbf478c49fa7658836a4640234a6cd2d0f8d697dec41045ad9",
    "5b05a65dbe369e96b0e2b54c9efcd403c233e8e9e5af2abc3fda7f3a55776710",
    "8f0c5fb7ff079f30ebfd4e4315a4f4900ec3325201051eff987384dd17b86473",
    "d1b13a9ea85baf25813f1fcd3402246281876a4cbdb4153f95271fe90e59580e",
    "3262f2601be25094a848143175ddec40ebadf8e0f1a731c9ea44e70195309d78",
    "9bbcd63292a6e1e7b80d99fdf5b41ef1c4def49c0e5f683946c124218e729de0",
    "0b2ee08f1146aa31391a9b41dc56cf7270b2f8cb738b453c6bc3dc3a215abb31",
    "3d8ac449a3e6592179a84249c1a570364b43b9cf0647c7e451d7e8cb1b86dda1",
    "973b3e25345e054e104bbbd326ab61d4ca001ed70d722cffe6fa867632c00341",
    "567171997059dd8cc381e05cf9695c3aadd40660ad6c8e7820ccdd8b35b1b812",
    "6be7c45f1cea3cc9505afdee339f1655a7f38668391306dc12f08907ecb861e6",
    "fc71063c7243ea00857c2df0da0e2f5b9495a85d9b1fb1c8039c5521015c6bc7",
    "eda9e8d55a2f213e2a93808164819bf57b8f162bd123ac2dd84e47eb610b7715",
    "fbe7995c9049a8bfdd950161fe03d6c41d6a8c85a4f79246769d71738e0a0f6b",
    "e7146b0b213ea334da093eb62136fcd9f51c294cf5d19ffa9b6a5e3e7149db28",
    "fa86354d2da86c5c7ce97085480fa8e0fe5191869ec3153df5ea880b1b2c8b36",
    "2e0f2b6805c230d993836a2c7d05d7cd449bdc911c343c67a6e0763bd8725e55",
    "6afaef7acff222f73de39a0ed22b68585dbe65afd6c2a9342194d961599149d4",
    "dfc3d398f4ac88e5f730fa86a07f41d00936086f565847621b76c8d75c13bc20",
    "afa0d1aa81d8502723783d543533ce641681f320a3d0a7a0cb35e82faa905301",
    "d1944781e2da4baad7ee21ac9c70f98f1bcacdc1941317da8ab8cda945438f8c",
    "eb3344b05a17413d324be13bb4034f5328636f53ce11589e459f1cb78f72af99",
    "1103456a0ae6c0ca9122063710f3a7f0ca590a06f9420f1365c2d1e4e08afe36",
    "7afd2aaf6705e146fe4600164d87e0b4cbe9db0b1641cbe822f62c6fbf88ca50"
  ],
  "higher.wav": [
    "5c1fab592f8261e715a4768431fabdad58db9a9ef6b31632989b772c24c3e2af",
    "6a4ddee3e25e5b6b77b14a43e350d69f1498c037e124d1b85d82c261bf572d92",
    "b156ed8a1e520cfd86ec798d436e31e0fe571981dddd2e8de4ba6962d51ba756",
    "31065437ec265ee6ef0f2b36ca6a20bb5e18ed7453f4983aaa56cb11470d0c45",
    "525892df964b014034cb7748c4e18227d0139aa534d74ecaaf7397b852fbe667",
    "a5990a43deb4feb3f39f37838b40cf529d79686bbb52fe7e03da4b3aa10908ec",
    "57132ec238cc6d869d9322ee8711a67e522590859de05a6ac9617ce8b85dc0bd",
    "0cf70bb27601abf91f8aa72f929ab4c7499511150bb0c2ecbb3f03f56df75941",
    "6578b82df3ce0c8953f8335eff74026155a9be7cfd4235a297feb78390d83d00",
    "7aba148849e115bca0d6631dbd4ec67d8c75c5d4b63555365d07e2a172ae922b",
    "11bfcb84e97db56a89a3db19d269a6c0baa394927a62c7028dbd9b9d0ae7e327",
    "d9854108a66ef2e3f1c911931f0e77920cd0ffb7fbd4cad3063857a70f60b0a5",
    "a72037d3d2a2b26fd33ee37e49df5de4c180e2ae800b422db20566223c69c249",
    "d6e0b76cbfa7efdfc85542548ed57f3d18ed93985ecb313a196c96f3dc8feccf",
    "8401576651785844a6ebf4f808addb7eff5db2cbc712560532980576a0033687",
    "a2ad503a2a237f783dd60ef44c06100345a2e33644d5ecd8f87d3af9a4d1044e",
    "4f57caa619ae835a0312cf051f12ff5b40db7a9a61859784ec2057dcfc1934f5",
    "0529bf5db2a2abfa80a327691f1ba1c93cafdc3544f2548d1314652e3c2aa2f3",
    "cedee977f015880ad1814507aa877698b58f52485d7925cc046b7914e6896eba",
    "f0d85093945efd0f754f9bec1a5801587e42ecdfbb54a5f0fa38bfc7ea26397f",
    "1bb3a1d62cd5cf153dc9d704d1fe9c2c5efc629c45af0210d1ba73bb18099f2a",
    "d491b136dcc2f79a170fa8dad4e38561a7b4d9afb291d862482ce4df46a2bb47",
    "fa1e548a7094a5cbc706d66307bf8d08a9fdc819ff4128d78d67833df75b67c5",
    "b4d498ba5ab2005407e3855e9dc1fba0871b544a6f143b5f43466d577eb27624",
    "14b44e2a5c1105c5f116e1d1bfec0ee5708a0064992f0a1c93943c320b698d6c",
    "8d80404a6ca41e5598f26d3d6f3167c479a14b6c3503fc2046dbcc28d6b78f6e",
    "c35b708803b3f0f8247493def3d5a6e0617fb1d3559c5b2581eafd6eca7940d7",
    "f04f707456f51a5f49cbdf7590969384479c56ef4598c6bae91c5ce855e1951d",
    "68813811fd9e935bfc83bb84e3fb2c2af577797b0c788f4483120bdba2610f9a",
    "272b7fabe7047abaab0e84c1512ea3b6f69e09684578e346bad91ac2b2a0e8fd",
    "0ebd97062172e2dfa6e382e07b2e38c2d1f410dadb8c457f1de6a66c084a214e",
    "db9e10d5ed496764a7616d4cac8a37eb44dc7cd18111e9e927631b22c51745d6",
    "17c918daed0d28be166dda3e41cff3cf1a9b68961a4e31975d1cc9d6237e72bc",
    "afe6d1a04d9ae65dcd8429e7ba1372a96d2f212028ea516451fc2d51c6494189",
    "1e496cb7d9ba3594675d58c4841bf79e71832708717a3342f6d1187ab51a4c08",
    "86c3d1e15b8b256ba261a1905b141d4391e215aa57a5205b089d92d91600a014",
    "f2283908cf10411e50f85a1b32801055893e828d5d87055efa01d71982b35cff",
    "81f68a2c050e0ee067761d11e5b00790050780ccebb5af53ea20cbfb520b683c",
    "b44af4aa1cf2be84d49104b2bad53b05263c6e6e6b2a3d435197aacd8fc8f3b5",
    "6a7a85a59f1e8a4c96d8be9ec8d6158af2e2b9585269fb5ab4b250aa9290436a",
    "e5c40e2141a9009a24745d22dc344ac3dd7b99bb1d543be6b4705338a84ac1bc",
    "35332a51a561841ef801e5fdcdc3a7e086192d5226c8eb6b51ea1551fb99285a",
    "7bb7e53fab6845345a56aa2ad571daa52c4c3d49b2f55ff43a050fb2d1d90719",
    "5722d21daaefddf6c2a612837e8a8da9daf34e966a30cb98119646c552df6c7c",
    "553032969e26232581737b8831d2a2596681711208dfba0edda4dff27f64eaa0",
    "345909c5f7169e72a5416493c35c41563ee3f6e2ab520c20d48e64755cb8e271",
    "da914cf31f78a9f45f3cfbfe972f7bc841ca65030c523bfe8e22095b2eaf8bce",
    "23380d80f21578272e29f8c016674b3bb9404b645268871d8dbe3ef9c12816ab",
    "7ea117989cea05247da19426ccf7dfff4d5da22cd921a2a1bbf1686ab02f7542"
  ],
  "boogies-in-my-soul.wav": [
    "3ecaecd26d4b9aab36f86496e1484054e5c23449ee93b51e3fa50e1861d88fef",
    "c76c8b9237be0eb8caf4ed880cdca0d8524cca1b9596d12c9721cfaf1fc1246c",
    "4f46afc8b0619f4ebee4be659f9a478d06fbdaee084316c01a95d62652ec2704",
    "c951dece8273bfa6a0f0c87a125f64bf2572b8322cb398e3a5003ecff93c089d",
    "7e36fd0e4cdd094d94026c9539916e98b9848d115885b09b2b45315cd31cc83c",
    "8bdae51ba31d9163f8ca1d0cabdead66e8c22cc5ed2b2d9f18eb0cb7d8629534",
    "81e51fa4b7acd4416e0ddb438a2b9f568c1879b7165773e2dca084fb4a8f1f68",
    "a423e01d37d1bb0a4d9d0c75ee3a496644b6eabb53fceaf2eb8bb71faf7dc9e9",
    "345f803fb96e602bbcd8fb64ac5272b8eeb9edf198fba22fed173950af7c146d",
    "d8a2e092fc6599321839e1a0b0a5706bd12819237fad1aa6e2e9c4b9d1e35a03",
    "333085a6ac0de1f34fd8bae483a3e32f7817b517d61319dd3ef263a828c94025",
    "2564b06922800c3eb7c7b763ceaa49d245b9744a14b74bea5931a376e315a136",
    "bd733f701456265e3908b26233c9618a930ccaf5d46a9ad4f84bf3d3d0a9600e",
    "3327d969703baf5720b1b48aa8033630c67018c092847a975f55d3c3367acf6d",
    "db9a42672deb7aaa32c545818a624a30083e7a2686e5d907bf1e6000540afa41",
    "4086db4d2ed7b0b3596128d7ac1c1d26c24ab1158e0da99df25d83751667bd6f",
    "295266b5f8196c7060df3d0ae98f62cbf71798f9dc1a1e662d160294d9714f2d",
    "7b2dd520298a209f58c6146eb6091ba7f8f3d4e13c575b0466f53616062d4325",
    "d57fb9013df7281028c53c135e225932dc1897f156de3f93578cf40a86537430",
    "1dceb842342b81111d06084f2cc10cc35b6df4b3fed5cfb8f5933baed2648a14",
    "9aa2ba67ec440ad5c465fea707058023c0bcb706bacc19332b0ab5503fe91554",
    "897a666f86161f5e426642f3f8c4914031b3b8c3cdf5ddbd1658b7c65f4a7865",
    "76b9a85a9d00e4a4f426ef990534a0c9e0c6531d6a53e962f32e367383301cfa",
    "c7dabdf0162664dc1487d037ae53404368103a30a18463c7daf6101880c667e8",
    "a38858d6b032f21e98f295d1f5d3bb53f4681b8c795b5ff6a9239ae42e5db513",
    "3b6724dfff2a8c2ee58094b00c7ceb99220396c6667cdd060ade8ff13be38177",
    "b6d31b675dc75ef8944619e4992b44babcdac480750a40d6b7c43b551f11f5b6",
    "e90e01b79675236aa5d7f8794c74091010d014628a44c035fbbbf7a1542a7b6a",
    "77f26e22b2d0c4edc4570b753f625c45953b64f59d51fe026b1d4aceb78ff2f1",
    "eaf25bf085f3c6b3ddef46ea5717c24a7ad0fc932662ef162db34e220b494c8f",
    "f5a1d1d58ba9effbee5218400a5480386a8ed64fdd0c8ef98f336db9e996b35f",
    "38fbc971891144b9308b3a4abe67ff994487e52c12be5b7c709152bc442ae891",
    "ca7d2e973b9d19b92255db10e54c087f53ce5263e0951fc89cb2e3b3d0854565",
    "3b3310a76d5d7947a78cbd42c51a5c16c1c2e46d7fe13fe8eeace32bae9a2ced",
    "75148d4c430316729a0a26f1cfb2999c46d983f4069ef8cb3a56977f1b0c2669",
    "422a35826bcdbf289bd8a708b297b6d06b5ac0a2067e36790ccc56a621c1c541"
  ],
  "its-our-time-tonight.wav": [
    "cae6ce75e323bccb53a9908f116005881577782b5fb130c2fc336ef1d64ea325",
    "906ad852dae0446285ac3ad1eef1681b8dcf7d5a0d0d50bf7f8efa72ee382fa7",
    "af0507ed4d316bf354b511db8f3ec6848eefd83752ae453dfbc010727328d442",
    "ab8f3fd5008378e24bca09b37d09e2baaeaf4e3e61386a0ffdcef7a0b45d8e9f",
    "8a9e3b518160528411bed069838ac9d94526095d6988ec6ed5b8e034a95bd90c",
    "984bc9c9090ee88a13000a7988cc2391136ce60c4072ee1e985854f69d21e576",
    "a49c4e7cff42e261711cba8b023abef48c339bd1c836af6ac78123a4a55a3074",
    "0284b05eac973dda0e746c064bffdb6d45bc040ee0d91b8a0dff1c3768f783e6",
    "872721f730c831444cce3f3436d52ec7285676513a458716d96ef70adb99f63a",
    "156a0bad337f8dc4b29e678c9fe02acb5c3ac78b4e95708109a6eb1d68ab890f",
    "ebe4360cccc105e8bbbfaace7a56aaa6cbf2ad98724c0dfaf1f5d76dcb031222",
    "7fd71898a91c980c7821e1b4484ba79c3104f799905f5bcf50a4c3f3b8d4907d",
    "b6a2e756041001a1d7be9f2f114f06a2a6b821d5fb0edf67fb9e584950d376f4",
    "535a075b0b65bea6293546e38e02fb26b388fc48f4c7d3cea647bc3bab115cec",
    "5da5d8ca5f274e38a8ec624a62b6f96d3922931edff5a6c08fce86a1ac505c44",
    "31066857aeaf3e8c3408648ceaa40d9922653f5e1825e02763de73f57087241b",
    "1d11bf36b22db38ec2ff84fbea032eaf3d8413ce24c96c2e12808892e182a89d",
    "1adca1e2969dd18c2fceec5a4f072a54354c5db7b2cddb9dda3e7ee89fb9af80",
    "391c1161545bdce139655677bdf2848c0341968bf1bdbee2ab67ae6f17b10403",
    "a2d73a1b88a0efc17ea7d07d7e6bdf68760d9035d4d57124e8b27c36167f1077",
    "30c3017e7e71d2f1f6106e0c2ec8e621a5d5f68cdebb5463bd9bbb7999217cb6",
    "56aac31aab354c2486cc6aa4f122826fb1b7e7571de6cadb2d3aae87e3235f51",
    "45f5414adb860fa15b87bf8689dfee6caa7a55de539d4081bc5bca74b8dccd0b",
    "121d7d7131670a570f15d82807bb512809f62ee50c26f471ab822f3999dbf397",
    "90612861cd00a150967ac0b02717c7193685195323b2342bce06f985af0eacee",
    "3dec801c8b328373490707e44d9ce00f5ab1d759bc1fdfac3b999e0f20f2e28d",
    "c7b2757f217491b5de843e778238aa955ac86cf8c588e7e67e7e736c75f8ec4a",
    "0240e5e74c900c4ae87b95a911f9d0d4340c17cbe756665692f21cd64822e1fa",
    "a0d87d4e5d9ada5177cf6821cd0ead559e7266a23773d443a6b1ce52b4bf69c9",
    "2473eb2f8e80a3ca0dd59469d0b8d6abfb6de0e21f879162afa1c3f7ba8ca6ad",
    "b48fd016cd8e6da1d69978680bdd8b2396faca0dc40a1cad0eaaa02487bac735",
    "e178742a90e76c99d9168486357d34ea07cca4deec66537381f23936390c4c52",
    "3221c9e60f71a8e81a0d53eae43b6a79bec4af9e4fab088c07bc5dec8a95180e",
    "fdd8620f14c5fca55da9314fa6cf171bdaa25a8071bdcadbb88772cbd42dc3bc",
    "8a1281467565c0b458c78de3fdceaef8ac2ada378122655ef65a243816b02a95",
    "7bf15f0f15e233f8f055f5f11a548918fc15827be8b45fa734de61c0ee8ff518",
    "3fb630c61dca6e709da07ebc283533fedc470a8262fc492a595e08228eae7cc0"
  ]
};


const COOKIE_NAME = "memi_download_access";
const TRACKS = [
  {"key": "all-i-want-for-christmas-is-you.wav", "filename": "MEMI P - All I Want For Christmas Is You (Unreleased Mix i).wav", "size": 87861270, "hash": "dcb103f5693bd6b8c34f0a0ee21d7695dd24626f7bcc3716deb02365547a3a0a"},
  { key: "the-light.wav", filename: "MEMI P - The Light.wav", size: 54030318, hash: "3cfd74d608749cc8337cc2b9569f4bd13f2a6ba2dc33084bf3f8ad86cd6216ca" },
  { key: "higher.wav", filename: "MEMI P - Higher.wav", size: 101277234, hash: "6f2015d9fc536ff7089db6ed27fad355afb7d4ab6e27613d189b05cab595d6f3" },
  { key: "boogies-in-my-soul.wav", filename: "MEMI P - Boogie's in My Soul (Extended Mix).wav", size: 73953072, hash: "0f04921dc975bf854530c049a0081e655f131aecc58bfe83b12fa68959c3e80b" },
  { key: "its-our-time-tonight.wav", filename: "MEMI P - It's Our Time Tonight (Vocal Mix).wav", size: 76688376, hash: "38a4ef9d8fdd363f0c783a830ee4c2cc3e10129c98450c2af4cd11a3cf7fa2da" },
];
const SESSION_SECONDS = 60 * 60 * 24;

const encoder = new TextEncoder();

async function signature(value, password) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(value)))].map(b => b.toString(16).padStart(2, "0")).join("");
}

function privateResponse(body, status = 200, type = "text/html; charset=utf-8") {
  return new Response(body, { status, headers: { "content-type": type, "cache-control": "private, no-store", "x-content-type-options": "nosniff" } });
}

async function digest(value) {
  const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function sameValue(left, right) {
  if (!left || !right || left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return difference === 0;
}

function readCookie(cookie) {
  return typeof cookie === "string" ? cookie : cookie?.value;
}

function passwordPage(message = "Enter the shared password to access this private area.", error = false) {
  const color = error ? "#ff8c74" : "#d7ff48";
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>MEMI P. — Private access</title><link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;600&display=swap" rel="stylesheet"><style>:root{--black:#10100f;--cream:#f2eee7;--acid:#d7ff48;--line:#383834}*{box-sizing:border-box}body{margin:0;min-height:100svh;background:var(--black);color:var(--cream);font-family:'DM Sans',sans-serif;display:grid;place-items:center;padding:24px}.panel{width:min(570px,100%)}.brand{font:24px 'Archivo Black',sans-serif;letter-spacing:-.07em}.eyebrow{color:var(--acid);font:12px 'DM Mono',monospace;text-transform:uppercase;letter-spacing:.14em;margin:70px 0 18px}h1{font:clamp(3.6rem,11vw,6.5rem)/.82 'Archivo Black',sans-serif;letter-spacing:-.1em;margin:0 0 26px}.message{color:${color};font-size:16px;line-height:1.5;margin:0 0 30px}label{display:block;font:11px 'DM Mono',monospace;text-transform:uppercase;letter-spacing:.1em;margin-bottom:9px}input{display:block;width:100%;border:1px solid var(--line);background:transparent;color:var(--cream);padding:16px;font:16px 'DM Sans',sans-serif;outline:none}input:focus{border-color:var(--acid)}button{margin-top:14px;border:0;background:var(--acid);color:var(--black);padding:15px 18px;font:500 11px 'DM Mono',monospace;text-transform:uppercase;letter-spacing:.1em;cursor:pointer}.note{border-top:1px solid var(--line);padding-top:16px;margin-top:52px;color:#817d75;font:11px 'DM Mono',monospace;line-height:1.5;text-transform:uppercase;letter-spacing:.06em}</style></head><body><main class="panel"><div class="brand">MEMI P.</div><div class="eyebrow">Private download room</div><h1>ENTER<br>ACCESS.</h1><p class="message">${message}</p><form action="/downloads/login" method="post"><label for="password">Shared password</label><input id="password" name="password" type="password" required autofocus autocomplete="current-password"><button type="submit">Unlock downloads</button></form><p class="note">Private test area · Access expires after 24 hours</p></main></body></html>`, { status: error ? 401 : 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}

export default async (request, context) => {
  const url = new URL(request.url);
  const configuredPassword = Netlify.env.get("PROTECTED_PAGE_PASSWORD");

  if (!configuredPassword) return privateResponse("Private downloads are not available yet. Please try again later.", 503);

  if (request.method === "POST" && request.headers.get("origin") !== url.origin) return privateResponse("Forbidden", 403);

  const expectedToken = await digest(`memi-p-downloads:${configuredPassword}`);

  if (url.pathname === "/downloads/login" && request.method === "POST") {
    const form = await request.formData();
    const candidate = await digest(`memi-p-downloads:${String(form.get("password") || "")}`);
    if (!sameValue(candidate, expectedToken)) return passwordPage("Incorrect password. Please try again.", true);
    const session = `${Math.floor(Date.now() / 1000) + SESSION_SECONDS}.${crypto.randomUUID()}`;
    context.cookies.set({ name: COOKIE_NAME, value: `${session}.${await signature(session, configuredPassword)}`, httpOnly: true, secure: true, sameSite: "strict", path: "/downloads", maxAge: SESSION_SECONDS });
    return new Response(null, { status: 303, headers: { location: "/downloads/", "cache-control": "no-store" } });
  }

  if (url.pathname === "/downloads/logout" && request.method === "POST") {
    context.cookies.delete({ name: COOKIE_NAME, path: "/downloads" });
    return Response.redirect(new URL("/downloads/", request.url), 303);
  }

  const parts = (readCookie(context.cookies.get(COOKIE_NAME)) || "").split(".");
  if (parts.length !== 3 || Number(parts[0]) <= Date.now() / 1000 || !sameValue(parts[2], await signature(`${parts[0]}.${parts[1]}`, configuredPassword))) return passwordPage();

  if (url.pathname === "/downloads/higher.mp3") return privateResponse("This download has been replaced by the WAV collection.", 410);
  const track = TRACKS.find(item => url.pathname === `/downloads/${item.key}`);
  if (track) {
    if (request.method !== "GET" && request.method !== "HEAD") return privateResponse("Method not allowed", 405);
    const store = getStore({ name: "private-music", consistency: "strong" });
    const ready = await store.get(`${track.key}.ready`, { type: "json" });
    let data;
    if (ready?.hash === track.hash || (uploadKey(track) !== track.key && ready?.hash === "16df41bce713597ad93037afa4e7c769c50950a8be23363522437c3e76322334")) {
      const partKey = ready.hash === track.hash ? uploadKey(track) : track.key;
      let index = 0;
      data = new ReadableStream({
        async pull(controller) {
          try {
            if (index === CHUNK_HASHES[track.key].length) { controller.close(); return; }
            const part = await store.get(`wav-parts/${partKey}/${index++}`, { type: "arrayBuffer" });
            if (!part) throw new Error("Missing WAV part");
            controller.enqueue(new Uint8Array(part));
          } catch (error) { controller.error(error); }
        }
      });
    } else {
      data = await store.get(track.key, { type: "stream" });
    }
    if (!data) return privateResponse("This track will be available shortly.", 503);
    const response = privateResponse(request.method === "HEAD" ? null : data, 200, "audio/wav");
    response.headers.set("Content-Disposition", `attachment; filename="${ready?.hash !== track.hash && uploadKey(track) !== track.key ? track.filename.replace("Mix i)", "Mix)") : track.filename}"`);
    response.headers.set("Content-Length", String(track.size));
    return response;
  }

  if (url.pathname === "/downloads/upload-part" && request.method === "POST") {
    const selected = TRACKS.find(item => item.key === url.searchParams.get("track"));
    const index = Number(url.searchParams.get("part"));
    if (!selected || !Number.isInteger(index) || index < 0 || index >= CHUNK_HASHES[selected.key].length) return privateResponse("Invalid part", 400);
    const bytes = await request.arrayBuffer();
    const expectedSize = Math.min(CHUNK_SIZE, selected.size - index * CHUNK_SIZE);
    if (bytes.byteLength !== expectedSize) return privateResponse("Invalid part size", 400);
    const hash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map(b => b.toString(16).padStart(2, "0")).join("");
    if (hash !== CHUNK_HASHES[selected.key][index]) return privateResponse("Invalid WAV content", 400);
    await getStore({ name: "private-music", consistency: "strong" }).set(`wav-parts/${uploadKey(selected)}/${index}`, bytes);
    return privateResponse("Part saved", 200, "text/plain");
  }

  if (url.pathname === "/downloads/upload-complete" && request.method === "POST") {
    const selected = TRACKS.find(item => item.key === url.searchParams.get("track"));
    if (!selected) return privateResponse("Invalid track", 400);
    const store = getStore({ name: "private-music", consistency: "strong" });
    const parts = await Promise.all(CHUNK_HASHES[selected.key].map((_, index) => store.getMetadata(`wav-parts/${uploadKey(selected)}/${index}`)));
    if (!parts.every(Boolean)) return privateResponse("Upload incomplete. Retry the file.", 409);
    await store.setJSON(`${selected.key}.ready`, { hash: selected.hash });
    return privateResponse("WAV uploaded successfully", 200, "text/plain");
  }

  // Setup accepts only the exact artist-supplied track, never arbitrary files.
  if (url.pathname === "/downloads/setup") {
    if (request.method === "POST") {
      const form = await request.formData();
      const file = form.get("track");
      const selected = TRACKS.find(item => item.size === file?.size);
      if (!selected) return privateResponse("Select one of the original WAV files.", 400);
      const bytes = await file.arrayBuffer();
      const hash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map(b => b.toString(16).padStart(2, "0")).join("");
      if (hash !== selected.hash) return privateResponse("The file does not match the original WAV.", 400);
      const store = getStore({ name: "private-music", consistency: "strong" });
      await store.set(selected.key, bytes);
      const complete = await Promise.all(TRACKS.map(item => store.getMetadata(item.key)));
      if (complete.every(Boolean)) await store.delete("higher.mp3");
      return privateResponse('<p>WAV uploaded successfully.</p><a href="/downloads/setup">Upload another WAV</a> · <a href="/downloads/">Return to downloads</a>');
    }
    return privateResponse(`<!doctype html><html lang="en"><meta name="robots" content="noindex"><title>MEMI P. — Track setup</title><h1>Upload WAV collection</h1><p>Select one original WAV at a time. Keep this page open until the upload is complete.</p><form><input type="file" name="track" accept=".wav,audio/wav" required><button>Upload to private storage</button></form><p id="status" role="status"></p><a href="/downloads/">Return to downloads</a><script>
    const tracks = ${JSON.stringify(TRACKS.map(({key,size}) => ({key,size})))};
    const form = document.querySelector('form'), status = document.querySelector('#status');
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const file = form.elements.track.files[0], track = tracks.find(t => t.size === file?.size);
      if (!track) { status.textContent = 'Select one of the original WAV files.'; return; }
      const button = form.querySelector('button'); button.disabled = true;
      try {
        const count = Math.ceil(file.size / ${CHUNK_SIZE});
        for (let part = 0; part < count; part++) {
          status.textContent = 'Uploading ' + file.name + ' — ' + Math.round(part / count * 100) + '%';
          const response = await fetch('/downloads/upload-part?track=' + encodeURIComponent(track.key) + '&part=' + part, { method: 'POST', body: file.slice(part * ${CHUNK_SIZE}, (part + 1) * ${CHUNK_SIZE}) });
          if (!response.ok || (await response.text()) !== 'Part saved') throw new Error('Upload interrupted. Please sign in if needed and retry.');
        }
        const response = await fetch('/downloads/upload-complete?track=' + encodeURIComponent(track.key), {method:'POST'});
        const message = await response.text();
        if (!response.ok || message !== 'WAV uploaded successfully') throw new Error('Could not finish upload. Please retry.');
        status.textContent = file.name + ' — WAV uploaded successfully (100%).';
      } catch (error) { status.textContent = error.message; }
      finally { button.disabled = false; }
    });
    </script></html>`);
  }
  const response = await context.next();
  response.headers.set("Cache-Control", "private, no-store");
  return response;
};

export const config = { path: ["/downloads", "/downloads/*"] };
