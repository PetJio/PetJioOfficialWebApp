import { LoginImg } from '../assets/images/images.jsx';
import { Modal } from 'flowbite-react';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { IoArrowBackOutline } from '../assets/icons';
import axios from 'axios';
import { toast } from 'react-toastify';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';

// Pet breed data for the select options
const petBreedData = {
    Dog: [
        {
            name: 'Afghan Hound',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQ_7qKGxJBJZNpZWH42bgCRBmUGOR8Vrg4r4pWE-_WqjpB_PJNTYSQcwUKFwabPEA_1Elr3W-7nV_lCOXBDl51Kyg',
        },
        {
            name: 'Airedale Terrier',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5Xjy-JMNe_1t9XQTDQ43mDhc9cPg89s4QRAB6JFMqkaeIddz6jvkfPkHK8LkNNiNAnS7yf_VDVsvJOrxpOE0GRQ',
        },
        {
            name: 'Akita',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSweUmS1R93Pl1vpx8GJvBdl9PmGR_YoGStzNhWzwSofe1Sv_HBFgO0m5vw2rj0XfH0a5xNDLjdRKwbWwveBLS_eQ',
        },
        {
            name: 'Alaskan Malamute',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRicfPnI5QHKx1tUXT7Y6CoVQgj-uCFJFTDGdNhiMU9N6cXT8LWyvb5b9DEcUWiBQA8tnBq7L479I3R2v2ZZZ2kKQ',
        },
        {
            name: 'American Bulldog',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQKWa5xYaTPJO9VPrp0s7BXKfQoDaf4ALl3ruUc2fhNoDZ_YmvtbQbsWm7dxjGSTEm-_dLhCfdD5VRTWR_OHE8umg',
        },
        {
            name: 'American Pit Bull Terrier',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQfXHhzI5ESDPcoCYpJhr4T8MG-nXjeMXe4a33QavW6K1S4ae_iKKRhma1IT-qA65UTIDFqNKdMF-VRzi9l_0zyQ',
        },
        {
            name: 'American Staffordshire Terrier',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRRlwULrfaYCWh3T4ctbpkhBRSn9Y6IK9I5P6foNZSQBaoz1-wBayw0JsPDSiAdAJ2QosZ3lg4kkv4gdp3VWlm_CA',
        },
        {
            name: 'Australian Shepherd',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPt-nQ6p8vpv8-Xklt1P8GWfeshTypRd4tnjNDFuZewcIDaoVmVoQla7SbIoeUHaxbCWgbZ1W7iq2mYI17k6y5ng',
        },
        {
            name: 'Beagle',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSl0sjQn75-54xePDrxDPgWfd_oBKnxLdDD4VKluIrJgENy6Pw11ET2oxSKG1dtx18-2IzuiZvb7VKcylZB9wyOcQ',
        },
        {
            name: 'Bernese Mountain Dog',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5T67_mg6mPb8iML-Ig7zWpYftgNEgjM7t_FUY1EIqMM9E-BXKqm3ti0wd4kUGAzO8f0_4hPbwziHqovNAadbf0w',
        },
        {
            name: 'Bichon Frise',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTgujj5y881toDj9OAZUhTirCe_EXIUdmyZg7_pTRzNCZeqen-qLWIIvtlnqKyUCGCn9Ho8PIUwlm4BPBQQxON-cg',
        },
        {
            name: 'Border Collie',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp8UBoM5p1AKH2F6fXdAiIZgMDV6oORICbQ9Pzfy5AT-3b3cpnO7oncaWQ95JoRl60yThdUysq1_BSnfCjbx7AlQ',
        },
        {
            name: 'Boston Terrier',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTU2_iHOEolaL8bEMjWi4hOBWE-euCLerTvdDRUpK2HgDD9N0LtsI5FTmT0kMEKdznBrUotmOXrGkjkptTAMop_yw',
        },
        {
            name: 'Boxer',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQLHhzX9zxWTYYx9YPem7lKBkQGe3NyJIlH-9f2e6fbmRJBLA97-uu8SdJOcB-oZtEB1F6iAhiZ_0sxwBgvh487Dw',
        },
        {
            name: 'Bull Terrier',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSY7I7_S1_RYwLYEoXMMD0s_NwiDpcwGYeFWMhDEGzaRsDfHnDOSJdGI0gVvo92ofi2qUzmsoaTi4cpQqHf1rn36g',
        },
        {
            name: 'Bulldog',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTxCfvZ9P1kNETFkeXGnk5Dlmt_xr3dcUunc-N0bCFU5KLLPRf5pl-P6xgvU5uQj2ad4Gc51T9vFJ6qwE_Uq7ac1w',
        },
        {
            name: 'Bullmastiff',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRCSWaZorNoGQ-534OTb4sDHBoUkra0SoqgEQuioB7T-egHIuwnJVculgJzXJY7P2gtKLcptxsRqaZUwDzauh25IA',
        },
        {
            name: 'Cane Corso',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQKgdo1vik4iKZyAkJ7CaMceAYQDMn_ygORWbN42C_tdGK1G_3RaHVO-nDrNBh1jjKf9Qa5rTEKvIWHu21-Iyps5g',
        },
        {
            name: 'Cavalier King Charles Spaniel',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQkPemohugC8H29uoFy1WW6P8THE8apDLxSgaVMgSEkz7Cbp0RtWcQPxsAXARbK4QmpwX2s5wSgGR_E8ioNq81Ubg',
        },
        {
            name: 'Chihuahua',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQ75BsgYYDX8HGbWGWMAMdwqKw26zIbHXvacQ_JhmT9C5DznmbQFZ2X2I5MrRk2BNhPXfml4fyMouHTl62t8ojxtw',
        },
        {
            name: 'Chippiparai',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRA8pxFVvDxRwdQMNONycRuXd8ViclH7kjWFvtOEuo8PY8rUU9qNCCxIstW7esBzUBII-Qt-vktj2LEf3cTKQn9Ew',
        },
        {
            name: 'Chow Chow',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmjmdpROQYdX-iV60WE8YIFozJNckmXCmg2K7r96HQVNKo04ehFeUuOlnx2Ru5xcQzCY2sfaXjNzTk2nHfKmIS9g',
        },
        {
            name: 'Cocker Spaniel',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRPOfNiSg7TpYZ9v1nouTOIqIeW9sciXCg20SljcgLQNNYVdOwCHLGvBs7nFRf3U_aCmZ3aF7N2QMqiOYZ6KYNZDQ',
        },
        {
            name: 'Dachshund',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcS3UqzhfbiuG3W7AlKErO44GkVjyQOQ-K82Wl5cF-zqRPuJ-C-Wzpln9ri7wSjmrosUV2j8XZ8Wg9E7vcYGxiN3gQ',
        },
        {
            name: 'Dalmatian',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcR-MDQjc6Xp6AAsaGEpt1c90XBMifo7z_cVj96-Riu-6H_h0Ys4tosCsWxt6YfJBq88KBOqSCOYAN_07FUZuXghQ_313mtR5vITDAj9tg',
        },
        {
            name: 'Doberman Pinscher',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRoy-dtCqLIaj0XDe_vUIf7XCGs0ASJGhmmajXB3AZKd_tmMHmoMCLFNr55OLEYCBJ7PYJKth9PLDAN9chIfdBFdA',
        },
        {
            name: 'Dogo Argentino',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTSAm7f-b5Acg1O89pIkDavfAG0DAkLeSz8_XcT3KiUpzn6gp91EmpcW-43cYs-4mBZU9SpkdrJMtJdxmTimvIHQA',
        },
        {
            name: 'English Mastiff',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqXu3FANOr3zxQmo96ixz0UNAmq9iNs0Tscj6dtNVKO8icAwft7MEdunOx91zG7vkeIuBummMRkTtjTGb1dB9uCw',
        },
        {
            name: 'French Bulldog',
            image: 'https://cdn.britannica.com/44/233844-050-A0F9F39C/French-bulldog.jpg',
        },
        {
            name: 'Gaddi kutta',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_KM_Sk-5j97n9b8wiVOBBNKC-YUeQ1XGp1a425k_JLfpgxyKlOdAUFZIYq40himrkc78&usqp=CAU',
        },
        {
            name: 'German Shepherd',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRh6G8oI826930q9AHsjsHD8WAqB2CTG74qrlAJA-AhV1DoCQZWoVmBB0clHyQFhI9OP69lFk1YYo0FzEtZyOiaqTAO-e3anXV5eQNWTKE',
        },
        {
            name: 'Golden Retriever',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRHWNgtJvfMe4yIAOCPTpxRjPalxseEhGfMvW_B3Y3RLjhvwtCIHaYKt0D3K1h2qcWqqvvroakXVGKcAFnTDk7HhA',
        },
        {
            name: 'Great Dane',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLpNM6RTbcOruzQOI0w1VrjD3V-XV9k2zDu5WtGRNDEbZCPD-lURNgb7sYDOuFQBrDKlfcLA1R4sx4MyZAvsv3Wg',
        },
        {
            name: 'Greyhound',
            image: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/GraceTheGreyhound.jpg',
        },
        {
            name: 'Himalayan Sheepdog',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXZENl80qOCbSWavXcEkgZab2NjHjQRZNbG_c8u2v9JjlKTKrPjiBz1EDuO5AGsdX83Ds&usqp=CAU',
        },
        {
            name: 'Husky (Siberian Husky)',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXqDQ09teLJfDegHw9wSx0mCYyGnhVpH41vu1LguzbsFdZFwI78VspiQcOMXdvhb74qhv6C2x8gp89KhMqT7pIJw',
        },
        {
            name: 'Indian Pariah dog',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT157bm225hk7wi4oNlRPmlCSE7DCrHxpZP2GcWYdW8Lew3paHjr_RWIEXseNyMFB82EVhsE93ubeAiuvqmITU24g',
        },
        {
            name: 'Indian Spitz',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQcSk-F8RkHNRAcwhLjszhkV29BUQEf6tGG4v1BSyx84tMTxTCoy5jUQv3ZNVVkb-mZDrXuh9g992meL2hTgzpD_A',
        },
        {
            name: 'Jack Russell Terrier',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEZOxuQrtxNVQrfB6GmCQ-jIguTLm-ydfV-cb-P8iZ9PVRouLOCcoIkQtp6cYIofLNhq1dpvrYobG76X_jaewB4g',
        },
        {
            name: 'Japanese Spitz',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcR3LTs4JDcan5exbQDCEB7PdX_Lu1Hm3Jm5RBGAOphUbUtUvSibN_TJXIcgPUeGWHqjeAvdWyF1O-UZvJsEpLfI6w',
        },
        {
            name: 'Jonangi',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFI5nyhUcD5NnG7ywJJoWp6GD5mv3YiO9Q2g&s',
        },
        {
            name: 'Kombai dog',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcT5GUnvdCwEYbMNJ-03G7yX3EaaINnzdlvj_Cfbo7yVNgiz_DMddeSlmMwssm1gxMWqwy312g-K4I6JmfIYZ6PaKw',
        },
        {
            name: 'Labrador Retriever',
            image: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Labrador_on_Quantock_%282175262184%29.jpg',
        },
        {
            name: 'Lhasa Apso',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4zRgpjFMBhpQyM0rZzCNfFq8eRo7iELv16H5akUTzxpx_og06m-L6wKEjAubEdm5L3mrCV49iUvfaFzVZrdO0pw',
        },
        {
            name: 'Maltese',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT52_770s3MZ9UAVJultKdp95zQE-fNGAq8JWpfsmdO1IIWyxwff1JMYUuOchy4Fwb-gza8rzKikD1iqAYQ11v_aw',
        },
        {
            name: 'Miniature Pinscher',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTP9d1yfl0rwvbYJU2-1sfH7EYOquEUl7Yt_UvVN5SDkhLEWQYVsDy311H3ukPqynrEfXf3_Pw24XF1u_QNL7S8pg',
        },
        {
            name: 'Miniature Schnauzer',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTPUtigZ11_6EufC1apSoaOGiZxohQ7CtgNjePmXXDm528K4z-nFfSfDysoWDCOy6gfEmH4HYJyfixC5vH3YY_VWA',
        },
        {
            name: 'Mudhol hound',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcT-FzRvGH7YPaoxEVoAn6-XHz2DAKvPWWatThW-XUXEGRysPEFrVtGtkEGpmUmr-xqdKM4gsPzK6TzjqcaESops-w',
        },
        {
            name: 'Neapolitan Mastiff',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZxVKoyjnvBLPGFAVgPgnbGwZWpU5nWQUnJoA3huQilqSpwOiYuFaTbr-zTdLtR9XV5fVA3xOSI9jXngvSRpkd8g5Sj4UJyXZrJqV3-bU',
        },
        {
            name: 'Newfoundland',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2fnfq9TTr_nf-OgUFuENfKnFW9iy1mnLt4xm2yW7xo0pYhlMKq3ttfsddHa6XJlwnjy6WKZvVpe0fGL6XNOdQdo8dtlkjXSaklURu0Q',
        },
        {
            name: 'Papillon',
            image: 'https://image.petmd.com/files/inline-images/papillon-dog-2.jpg?VersionId=G04Iq3ogABmvZiqFTv5stmArrnwzNIOh',
        },
        {
            name: 'Pekingese',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSof7h4Y8RHG5fH5pTFm9A0PTCk8JTOf-rFqt5DJ0-uk_WR5U38Xsz6VhNg99Q3bpRVvhtG0Bhty1an--QH5ITu9w',
        },
        {
            name: 'Pomeranian',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSmZHEbhpg3tuhFMWUSe6ctQaV0BTc9JgilV_YJYF6Dir4V7QLUma-_RctPo8yfJVLNOpBgPGxyAlnkt4bOatBQng',
        },
        {
            name: 'Poodle',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcR5MHdwVARpJ0Q1uzOL2VOj82VAD0XllOz_LEnEihbLU23JBXpqTVdU8bbFsK8_FzXYQ15MpKbAwF9eCPrE1m0rsQ',
        },
        {
            name: 'Pug',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTxhvIMPX8FPVu7RxrhacYig2ao2v7_jyguQKe0l1cEeOn7tEM2Cdk7q0sgfR4YxZRJJFZDN5S22vC1LIiMEVgBtQ',
        },
        {
            name: 'Rajapalayam dog',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSfwGmmU7RbBgtNfg5Xpj1td7KhXQjc9aiRPdPL_yeyjcfumX5eVy1anjlJhhqr_8kdcAcVZb5Qf49BQf_TK2SDUw',
        },
        {
            name: 'Rhodesian Ridgeback',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQphL4UOfs0InpmcfwyfX91jPosQCNLxD2aNfe_jGXe_t22L2Eyb7gOOwMMkYBR1bhTX8CV7A1Agm_hUrtuuAxfAA',
        },
        {
            name: 'Rottweiler',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTt_UFD4m6NeXrKwfqWuIqPGXO3BspKXgM__Vc82bhv4UvWRnbLdAtm24UQrDM0nA07V_9XVCV2aeetb9DpemSDCg',
        },
        {
            name: 'Saint Bernard',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRZVZfXRwtpeic3xt1i7d811qFlZgqfIDvgGX2yPbgIaTRoMaYEfIkCUwSs-tJuzMpOtPD_CdEEZ7irFoSn5rryzA',
        },
        {
            name: 'Saluki',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcStR7YzNz7p-SvEjZ9l9P9_l3bxFItkDCwEBggFuUVFlUPAX1MuJqoQXNr2n853_p2Ge3_Jg4m2NKLsFmpuEYBWnw',
        },
        {
            name: 'Samoyed',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTepFEv9faR5Th4g5okOBMA0NOtiiX5b5sJxI8lM-gEoI8McNzaejBkVo0zMDyMiJrEH9-JCeKYjKeEi5j34GyIGT9uYhj-yrV0qOP20g',
        },
        {
            name: 'Shar Pei',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpnCF-HAE1sLQi_GcCSNxUXs9RyNH9_sCQJ4CerRrFeENHn_BQYIOa13GfpbDW8osfn1oTA-L1fj-d7oUd8OBdZuR954ol360rCyrjMw',
        },
        {
            name: 'Shih Tzu',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS1n1kJkGEKEctZ0kM9RJB1-hj2Df98q-S_KSmKhzFhiJvVQDwFAW6gWO5rYDm0WIulTI07RgBaP9QYJktQgoMajg',
        },
        {
            name: 'Shiloh Shepherd',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRANiFPcrhupixDAMRiIGBob-kPGRaBNiasshKJpK5yOtJCmp2pGMbOCZu2V1XJSEUzYvGMXhQFs5uDdE1AWNX2IQ',
        },
        {
            name: 'Tibetan Mastiff',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-uc9JEY7pRpozXDjOVHVkV5IiLtZg2r88lUljs0YnvVlclma7Fidp31i7o8x9B_1HlIBmG5wm5K8Oo2s97hE8qw',
        },
        {
            name: 'Tibetan Spaniel',
            image: 'https://upload.wikimedia.org/wikipedia/commons/3/38/Tibetansk_spaniel.jpg',
        },
        {
            name: 'Tibetan Terrier',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTmY6PaEnow0DdHtYbYD4A3hTJY88ed8ZWuTkqJfBYbYh65VyEFF7swbaeGhRRgAGMsW0jP0cveW_yLdwU8vhzUyA',
        },
        {
            name: 'Whippet',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSxyENWxYmtGHamszhdHntWkrJL0KvePrAe6za4wqvewGIZdeUjyN-fejsQC4ylZ9PUms_pXvAd2VVHR-8QeD039A',
        },
        {
            name: 'Yorkshire Terrier',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcR0gLoxezclGoSSKOkCT7hkwlx8bm2_-UlpAIagCMEObOgu-xw-_wy6CYLSz-HVxnOCleBUGuO1FildXSvoaqBxnw',
        },
    ],
    Cat: [
        {
            name: 'Somali cat',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREw2YqIC-jZOl32vyQFvIMtUxnIM2NJwcTidze3O1_yTgaSG8CbW8P9fb-ZHcYfze4XZMWhMiLDuXyGv5uktPPKA',
        },
        {
            name: 'Bombay cat',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTyn-AeARUakheMupwGJKFrWOag6fwqUhI2-_yZywXaSDaIkeANMyPD8KP0NYeJyikbaVuuf_n4GykR-_OjyOK0NQ',
        },
        {
            name: 'Chartreux',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRowkCpVJXwqa60xIaRGwOEhB0MfGM61t2FbNJkEC0hn6Celv-DFNV0qF_tPes1FOLtWRvcEP8CTZIxXLEsfP0upg',
        },
        {
            name: 'Oriental Shorthair',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVXsl6Rwmid1MU_GwFHMD323eOXeELtcZ0GVB63MCP01esZjspt84SMQ-XWqHDsQUBcJG3BjA0lXan6k8X_xnGrQ',
        },
        {
            name: 'Tonkinese cat',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKer_GOzqgG_NWv82VWDePiMcP2iwRrWtPhbspaA2aC-3UGSXG8lTpXo9yQaUPh9Kaay0&usqp=CAU',
        },
        {
            name: 'American Bobtail',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSEL1I0CDWyuUPVf8C0DlXQYPsnwfBLubO7Art6SsrQ4jjz5_SWIub_npfd8PqYD4n5QHF43lZMl-dXgKsLkpv2Lw',
        },
        {
            name: 'Singapura cat',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTvySeyGaW5nko4EmYEeovQ8oF23Nzu_8TjuugPMPj38Ubou0H4MAQsG-x4kx8spOXjZWdKz4hjCrYxyQ9Zxgby8A',
        },
        {
            name: 'American Curl',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcS0CMCz8k4sBv2hWAMWTSBTkS8GvvnIeLj_lx8Pi2nqFT0EiBAKkmnmHzNSkUbqbK6KShH62DBx8KId6ifD0KyD_Q',
        },
        {
            name: 'American Wirehair',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQ0j-Sj5kRuEAH6dH46ZuC5Ry-e3VnxqXannjl0I2pYd7fftldX_cwP9C0dDaZFiaPO7kbsmdBKa0tSjvFkxjJwlA',
        },
        {
            name: 'Burmilla',
            image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQWaSanJy4nrbVTNpLhbrcA7b2tYTkbzigtlAmNUgrm0InJ2mZ8jXYnUlUEHnjBLdElHgkYAcM8nFfX9nyLZHb3sw',
        },
        {
            name: 'Abyssinian',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIY-KEgFcMN5k4dPy9jGHc9lh74wCGckExfxkfcBYY4825jfvHY9ouzwv0Q6T4u-A7IwAzHbcr92WqAR7LBNK9Kw',
        },
        {
            name: 'Exotic Shorthair',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSqOhF_uBafxoDOvulIpVLJhIArJEw78lPgn_eVmcE6rdK51XNpyOO6LYfuMUpYsj1-tGAocHRpmW12kfbYc28nEg',
        },
        {
            name: 'Himalayan cat',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSSmAM1QdMG6R2DWeMnyUlBopc-Ua7S7kMKWPoTgkCQ0nyZKeR13sR50EjdGZFMqaJUzneF2N7xUdSPfrJ6-zYqqw',
        },
        {
            name: 'Burmese cat',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe22VieAO6UIZv7mrumu9mQU89CDyYVlFsG3s-2ZWj7TeKjDEe_sQve_FF7LGtkmSij6oUwM07yGYJdLvIX1C0-A',
        },
        {
            name: 'Maine Coon',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkXXIo9_tjg_bsNX9lij3G39cSUB4Tm25QoagHCFIm3UQB1vWnFl_gPBMxn4ekPpnh5mxDzY7Vo_A1WwycCKqqLg',
        },
        {
            name: 'Ragdoll',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2ha1hsJX8lhkURzUq6BeyJ7K6Ukdc4tui-7gLl1Z1wCMD0OfXv8J0vybS4TYIIkZco5A&usqp=CAU',
        },
        {
            name: 'Persian cat',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReYYQ7MAucpL8KFNgGYvclTaN1EfzpNOxBZby0qsdb-ur0z4JmEcmbHKcny4uNqpCCdiDM6aTLqdR3J8HfQhyiUA',
        },
        {
            name: 'British Shorthair',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcS78cR5VQ6K96vM9TmFSDOSThfp7pEhS0SGw9_gIdGPLsyO2AuUrFwNDKdQYZeVbf7I3Yh6_O-MQUFvyrGD-VYafA',
        },
        {
            name: 'Siamese cat',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRXXa3kjj1GcP_cowvEMEXTC95wibezcin_9eI2LI4DofpCrkiOMOx5nAFMQskusysPiyYta5EhT5wz4XHmw8iPnQ',
        },
        {
            name: 'Bengal cat',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTVelwJZLDdC7_7L6mSlHzWIIRwl9-RptwNVFjghK5nHLM-rRjTHmtfKdPX-2V-kwyMpZASmyNp7vLEHYa7of4bhA',
        },
        {
            name: 'American Shorthair',
            image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQhgTNCuDgVXM3besQcyklPg1UG_yct9CbGEiAqAlFu3SjHmjdWcJtjqpM8on3RGifxrsApvWGqisu49inxSZDFpQ',
        },
        {
            name: 'Birman',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7tHhgzVByApoNWt4tagPx9iCcWM8EuuHwbpDnH-6FLRG59JV_uCz9aR9Acf93v-pKuKEnRJEO8wTFZjQ6LTVfGQ',
        },
    ],
    Bird: [], // Empty array as we won't require specific breeds
    Other: [], // Empty array for other pet types
};

// Custom breed select component with images
const CustomBreedSelect = ({ currentPet, currentPetStep, updatePetData }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const dropdownRef = useRef(null);
    const searchInputRef = useRef(null);

    // Find selected category to show relevant breeds
    const selectedCategory =
        currentPet.category &&
        Object.keys(petBreedData).find(
            (key) => key.toLowerCase() === currentPet.category.toLowerCase()
        );

    // Find the selected breed data with image
    const selectedBreedData =
        selectedCategory &&
        petBreedData[selectedCategory]?.find((breed) => breed.name === currentPet.breed);

    // Filter breeds based on search query
    const filteredBreeds = selectedCategory
        ? petBreedData[selectedCategory]?.filter((breed) =>
              breed.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
        : [];

    // Focus search input when dropdown opens
    useEffect(() => {
        if (isOpen && searchInputRef.current) {
            setTimeout(() => {
                searchInputRef.current.focus();
            }, 100);
        }
    }, [isOpen]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
                setSearchQuery('');
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="mb-4 relative" ref={dropdownRef}>
            {/* Custom select button */}
            <div
                className={`bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg w-full py-3 px-3 flex items-center justify-between cursor-pointer ${!currentPet.category ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={() => currentPet.category && setIsOpen(!isOpen)}
            >
                <div className="flex items-center">
                    {selectedBreedData ? (
                        <>
                            <img
                                src={selectedBreedData.image}
                                alt={selectedBreedData.name}
                                className="w-8 h-8 object-cover rounded-md mr-3"
                            />
                            <span>{selectedBreedData.name}</span>
                        </>
                    ) : (
                        <span>Select Breed</span>
                    )}
                </div>
                <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                    ></path>
                </svg>
            </div>

            {/* Dropdown options */}
            {isOpen && currentPet.category && (
                <div className="absolute z-10 w-full bg-white border border-gray-200 rounded-md shadow-lg mt-1 max-h-60 overflow-y-auto">
                    {/* Search input */}
                    <div className="sticky top-0 bg-white p-2 border-b border-gray-100">
                        <div className="relative">
                            <input
                                ref={searchInputRef}
                                type="text"
                                className="w-full py-2 px-3 border border-gray-200 rounded-md pr-8 text-sm"
                                placeholder="Search breeds..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                            />
                            {searchQuery && (
                                <button
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSearchQuery('');
                                        searchInputRef.current?.focus();
                                    }}
                                >
                                    <svg
                                        className="w-4 h-4"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                            clipRule="evenodd"
                                        ></path>
                                    </svg>
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Breed options */}
                    {filteredBreeds.length > 0 ? (
                        filteredBreeds.map((breed) => (
                            <div
                                key={breed.name}
                                className="flex items-center p-3 hover:bg-gray-100 cursor-pointer"
                                onClick={() => {
                                    updatePetData('breed', breed.name);
                                    setIsOpen(false);
                                    setSearchQuery('');
                                }}
                            >
                                <img
                                    src={breed.image}
                                    alt={breed.name}
                                    className="w-10 h-10 object-cover rounded-md mr-3"
                                />
                                <span>{breed.name}</span>
                            </div>
                        ))
                    ) : (
                        <div className="p-3 text-center text-gray-500">
                            No breeds found matching "{searchQuery}"
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const UserRegistrationModal = ({ openModal, setOpenModal, onBack, handleSuccess, setIsLoader }) => {
    const [error, setError] = useState([]);
    const [numPets, setNumPets] = useState(1);
    const [petsData, setPetsData] = useState([
        {
            name: '',
            age: '',
            ageYears: '',
            ageMonths: '',
            gender: '',
            category: '',
            breed: '',
            presentVetName: '',
            presentVetContact: '',
            foodType: '',
            hasMedicalCondition: 'no',
            medicalConditionName: '',
        },
    ]);

    const {
        register,
        handleSubmit,
        watch,
        control,
        formState: { errors },
        reset,
        setValue,
        trigger,
    } = useForm({
        defaultValues: {
            // User registration fields
            firstName: '',
            lastName: '',
            email: '',
            mobile: '',
            age: '',
            gender: '',
            address: '',
            city: '',
            state: '',
            pincode: '',
            exactLocationAddress: '',
        },
    });

    const updatePetData = (petIndex, field, value) => {
        setPetsData((prev) => {
            const updated = [...prev];
            if (!updated[petIndex]) {
                updated[petIndex] = {};
            }
            updated[petIndex] = {
                ...updated[petIndex],
                [field]: value,
            };
            return updated;
        });
    };

    // Update pets array when numPets changes
    useEffect(() => {
        setPetsData((prev) => {
            // If increasing pets, add new empty pet objects
            if (numPets > prev.length) {
                const newPets = Array.from({ length: numPets - prev.length }, () => ({
                    name: '',
                    age: '',
                    ageYears: '',
                    ageMonths: '',
                    gender: '',
                    category: '',
                    breed: '',
                    presentVetName: '',
                    presentVetContact: '',
                    foodType: '',
                    hasMedicalCondition: 'no',
                    medicalConditionName: '',
                }));
                return [...prev, ...newPets];
            }
            // If decreasing pets, remove extras
            return prev.slice(0, numPets);
        });
    }, [numPets]);

    const handleFormSubmit = async (data) => {
        // Check if location is selected
        if (!data.exactLocationAddress) {
            // Trigger validation to show error message
            trigger('exactLocationAddress');
            return;
        }

        setIsLoader(true);
        try {
            // Get user data from the form
            const userData = {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                mobile: data.mobile,
                age: data.dobDay ? `${data.dobDay}/${data.dobMonth}/${data.dobYear}` : '',
                gender: data.gender,
                address: data.address,
                pincode: data.pincode,
                city: data.city,
                state: data.state,
                exactLocation: data.exactLocationAddress,
            };

            // Format pets data from state
            const formattedPets = petsData.map((pet) => ({
                name: pet.name,
                category: pet.category,
                breed: pet.breed,
                age: parseInt(pet.age) || 0,
                gender: pet.gender,
                presentVetName: pet.presentVetName,
                presentVetContact: pet.presentVetContact,
                foodType: pet.foodType,
                medicalConditionName:
                    pet.hasMedicalCondition === 'yes' ? pet.medicalConditionName : '',
            }));

            // Get location data from localStorage
            const locationData = localStorage.getItem('userLocation');
            let lat = null;
            let lng = null;

            if (locationData) {
                const parsedData = JSON.parse(locationData);
                lat = parsedData.lat;
                lng = parsedData.lng;
            }

            // Prepare final request payload
            const requestData = {
                ...userData,
                lat,
                lng,
                role: 'user',
                petData: formattedPets,
            };

            const response = await axios.post(
                'https://ufggygtfm4.execute-api.ap-south-1.amazonaws.com/dev/register',
                JSON.stringify(requestData),
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            // Success handling
            handleSuccess(
                'Your registration has been completed successfully with your pet details!'
            );

            // Reset everything
            reset();
            setPetsData([
                {
                    name: '',
                    age: '',
                    ageYears: '',
                    ageMonths: '',
                    gender: '',
                    category: '',
                    breed: '',
                    presentVetName: '',
                    presentVetContact: '',
                    foodType: '',
                    hasMedicalCondition: 'no',
                    medicalConditionName: '',
                },
            ]);
            setNumPets(1);
            setOpenModal(false);

            // Clear location data
            localStorage.removeItem('userLocation');
        } catch (error) {
            console.error('API Error:', error);
            toast.error(error.response?.data?.message || 'Something went wrong. Please try again.');
        } finally {
            setIsLoader(false);
        }
    };

    return (
        <>
            <Modal size="5xl" show={openModal} onClose={() => setOpenModal(false)}>
                <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">
                    &nbsp;
                </Modal.Header>
                <Modal.Body>
                    <div className="my-0 lg:my-0 px-0 lg:mx-0 flex justify-center items-center">
                        <div className="w-full my-0 mx-auto">
                            <div className="lg:flex py-8 lg:py-0">
                                <div className="w-full lg:w-6/12 lg:pr-10 lg:pl-4 flex justify-center items-center">
                                    <div className="w-full lg:w-full relative">
                                        <div className="absolute left-0 top-2">
                                            <button
                                                onClick={onBack}
                                                className="text-[#ff59d8] text-2xl bg-white hover:bg-black rounded-full p-1"
                                            >
                                                <IoArrowBackOutline />
                                            </button>
                                        </div>
                                        <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-6">
                                            Pet Parent
                                        </h1>
                                        <div className="overflow-y-auto max-h-[70vh] pr-2">
                                            <form onSubmit={handleSubmit(handleFormSubmit)}>
                                                {/* Personal Information Section */}
                                                <div className="border-b border-gray-300 pb-4 mb-4">
                                                    <h2 className="text-lg font-medium mb-3">
                                                        Your Information
                                                    </h2>

                                                    <div className="mb-3">
                                                        <label
                                                            htmlFor="firstName"
                                                            className="block mb-2 text-sm font-medium text-[#333333]"
                                                        >
                                                            First Name{' '}
                                                            <span className="text-red-500">*</span>
                                                        </label>
                                                        <input
                                                            id="firstName"
                                                            type="text"
                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                            placeholder="Enter your first name"
                                                            {...register('firstName', {
                                                                required: true,
                                                            })}
                                                        />
                                                        {errors.firstName && (
                                                            <span className="text-red-500">
                                                            First Name is required
                                                        </span>
                                                        )}
                                                    </div>

                                                    <div className="mb-3">
                                                        <label
                                                            htmlFor="lastName"
                                                            className="block mb-2 text-sm font-medium text-[#333333]"
                                                        >
                                                            Last Name{' '}
                                                            <span className="text-red-500">*</span>
                                                        </label>
                                                        <input
                                                            id="lastName"
                                                            placeholder="Enter your last name"
                                                            type="text"
                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                            {...register('lastName', {
                                                                required: true,
                                                            })}
                                                        />
                                                        {errors.lastName && (
                                                            <span className="text-red-500">
                                                            Last Name is required
                                                        </span>
                                                        )}
                                                    </div>

                                                    <div className="mb-4">
                                                        <label
                                                            htmlFor="email"
                                                            className="block mb-2 text-sm font-medium text-[#333333]"
                                                        >
                                                            Email
                                                        </label>
                                                        <input
                                                            id="email"
                                                            type="email"
                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                            placeholder="Enter your email"
                                                            {...register('email')}
                                                        />
                                                        {errors.email && (
                                                            <span className="text-red-500">
                                                                Email is required
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="mb-4">
                                                        <label
                                                            htmlFor="mobile"
                                                            className="block mb-2 text-sm font-medium text-[#333333]"
                                                        >
                                                            Mobile Number{' '}
                                                            <span className="text-red-500">*</span>
                                                        </label>
                                                        <div className="flex">
                                                            <select
                                                                disabled
                                                                className="bg-gray-100 border border-[#dfdfdf] border-r-0 text-gray-700 text-sm rounded-l-lg block px-3 py-3 w-20"
                                                            >
                                                                <option>+91</option>
                                                            </select>
                                                            <input
                                                                id="mobile"
                                                                type="number"
                                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-r-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                                placeholder="Enter your mobile number"
                                                                {...register('mobile', {
                                                                    required:
                                                                        'Mobile number is required',
                                                                    pattern: {
                                                                        value: /^\d{10}$/,
                                                                        message:
                                                                            'Please enter a valid 10-digit mobile number',
                                                                    },
                                                                })}
                                                            />
                                                        </div>
                                                        {errors.mobile && (
                                                            <span className="text-red-500">
                                                                {errors.mobile.message}
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Location Selector Component */}
                                                    <h3 className="text-lg font-medium mb-3 mt-6">
                                                        Your Location
                                                    </h3>
                                                    <LocationSelector
                                                        setValue={setValue}
                                                        register={register}
                                                        watch={watch}
                                                        errors={errors}
                                                        trigger={trigger}
                                                        storageKey="userLocation"
                                                    />

                                                    {!watch('exactLocationAddress') && (
                                                        <p className="text-orange-500 text-sm mb-2">
                                                            ⚠️ Please select your exact location on
                                                            the map before continuing
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Pet Information Section */}
                                                <div className="pt-2">
                                                    <div className="flex justify-between items-center mb-4">
                                                        <h2 className="text-lg font-medium">
                                                            Pet Information
                                                        </h2>
                                                        <div className="flex items-center gap-2">
                                                            <label className="text-sm font-medium">
                                                                Number of Pets:
                                                            </label>
                                                            <input
                                                                type="number"
                                                                min="1"
                                                                max="10"
                                                                className="w-16 bg-white border border-[#dfdfdf] text-[#333333] text-sm rounded-lg py-1 px-2"
                                                                value={numPets}
                                                                onChange={(e) =>
                                                                    setNumPets(e.target.value)
                                                                }
                                                            />
                                                        </div>
                                                    </div>

                                                    {petsData.map((pet, petIndex) => (
                                                        <div
                                                            key={petIndex}
                                                            className={`mb-6 pb-4 ${petIndex < petsData.length - 1 ? 'border-b border-gray-300' : ''}`}
                                                        >
                                                            <h3 className="text-md font-medium mb-3 bg-gray-100 py-2 px-3 rounded-lg">
                                                                Pet {petIndex + 1}
                                                            </h3>

                                                            {/* Pet Name */}
                                                            <div className="mb-4">
                                                                <label
                                                                    htmlFor={`pet-name-${petIndex}`}
                                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                                >
                                                                    Pet Name
                                                                </label>
                                                                <input
                                                                    id={`pet-name-${petIndex}`}
                                                                    type="text"
                                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                    placeholder="Enter pet name"
                                                                    value={pet.name || ''}
                                                                    onChange={(e) =>
                                                                        updatePetData(
                                                                            petIndex,
                                                                            'name',
                                                                            e.target.value
                                                                        )
                                                                    }
                                                                />
                                                            </div>

                                                            {/* Pet Age */}
                                                            <div className="mb-4">
                                                                <label
                                                                    htmlFor={`pet-age-${petIndex}`}
                                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                                >
                                                                    Pet Age
                                                                </label>
                                                                <div className="flex gap-2">
                                                                    {/* Years dropdown */}
                                                                    <div className="w-1/2">
                                                                        <select
                                                                            id={`pet-age-years-${petIndex}`}
                                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                            value={
                                                                                pet.ageYears || ''
                                                                            }
                                                                            onChange={(e) => {
                                                                                const years =
                                                                                    e.target.value;
                                                                                const months =
                                                                                    pet.ageMonths ||
                                                                                    '0';
                                                                                updatePetData(
                                                                                    petIndex,
                                                                                    'ageYears',
                                                                                    years
                                                                                );
                                                                                updatePetData(
                                                                                    petIndex,
                                                                                    'age',
                                                                                    `${years}.${months}`
                                                                                );
                                                                            }}
                                                                        >
                                                                            <option value="">
                                                                                Years
                                                                            </option>
                                                                            {Array.from(
                                                                                { length: 21 },
                                                                                (_, i) => (
                                                                                    <option
                                                                                        key={i}
                                                                                        value={i}
                                                                                    >
                                                                                        {i}{' '}
                                                                                        {i === 1
                                                                                            ? 'year'
                                                                                            : 'years'}
                                                                                    </option>
                                                                                )
                                                                            )}
                                                                        </select>
                                                                    </div>

                                                                    {/* Months dropdown */}
                                                                    <div className="w-1/2">
                                                                        <select
                                                                            id={`pet-age-months-${petIndex}`}
                                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                            value={
                                                                                pet.ageMonths || ''
                                                                            }
                                                                            onChange={(e) => {
                                                                                const months =
                                                                                    e.target.value;
                                                                                const years =
                                                                                    pet.ageYears ||
                                                                                    '0';
                                                                                updatePetData(
                                                                                    petIndex,
                                                                                    'ageMonths',
                                                                                    months
                                                                                );
                                                                                updatePetData(
                                                                                    petIndex,
                                                                                    'age',
                                                                                    `${years}.${months}`
                                                                                );
                                                                            }}
                                                                        >
                                                                            <option value="">
                                                                                Months
                                                                            </option>
                                                                            {Array.from(
                                                                                { length: 12 },
                                                                                (_, i) => (
                                                                                    <option
                                                                                        key={i}
                                                                                        value={i}
                                                                                    >
                                                                                        {i}{' '}
                                                                                        {i === 1
                                                                                            ? 'month'
                                                                                            : 'months'}
                                                                                    </option>
                                                                                )
                                                                            )}
                                                                        </select>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Pet Gender */}
                                                            <div className="mb-4">
                                                                <label
                                                                    htmlFor={`pet-gender-${petIndex}`}
                                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                                >
                                                                    Gender
                                                                </label>
                                                                <select
                                                                    id={`pet-gender-${petIndex}`}
                                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                    value={pet.gender || ''}
                                                                    onChange={(e) =>
                                                                        updatePetData(
                                                                            petIndex,
                                                                            'gender',
                                                                            e.target.value
                                                                        )
                                                                    }
                                                                >
                                                                    <option value="">
                                                                        Select Gender
                                                                    </option>
                                                                    <option value="male">
                                                                        Male
                                                                    </option>
                                                                    <option value="female">
                                                                        Female
                                                                    </option>
                                                                </select>
                                                            </div>

                                                            {/* Pet Type (Category) */}
                                                            <div className="mb-4">
                                                                <label
                                                                    htmlFor={`pet-category-${petIndex}`}
                                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                                >
                                                                    Pet Type
                                                                </label>
                                                                <select
                                                                    id={`pet-category-${petIndex}`}
                                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                    value={pet.category || ''}
                                                                    onChange={(e) =>
                                                                        updatePetData(
                                                                            petIndex,
                                                                            'category',
                                                                            e.target.value
                                                                        )
                                                                    }
                                                                >
                                                                    <option value="">
                                                                        Select Pet Type
                                                                    </option>
                                                                    {Object.keys(petBreedData).map(
                                                                        (type) => (
                                                                            <option
                                                                                key={type}
                                                                                value={type.toLowerCase()}
                                                                            >
                                                                                {type}
                                                                            </option>
                                                                        )
                                                                    )}
                                                                </select>
                                                            </div>

                                                            {/* Breed */}
                                                            <div className="mb-4">
                                                                <label
                                                                    htmlFor={`pet-breed-${petIndex}`}
                                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                                >
                                                                    Breed
                                                                </label>

                                                                {pet.category.toLowerCase() ===
                                                                    'bird' ||
                                                                pet.category.toLowerCase() ===
                                                                    'other' ? (
                                                                    <input
                                                                        id="manualBreed"
                                                                        type="text"
                                                                        placeholder={`Enter ${pet.category} breed`}
                                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                                        {...register('manualBreed')}
                                                                    />
                                                                ) : (
                                                                    <CustomBreedSelect
                                                                        currentPet={pet || {}}
                                                                        currentPetStep={petIndex}
                                                                        updatePetData={(
                                                                            field,
                                                                            value
                                                                        ) =>
                                                                            updatePetData(
                                                                                petIndex,
                                                                                field,
                                                                                value
                                                                            )
                                                                        }
                                                                    />
                                                                )}
                                                            </div>

                                                            {/* Vet Name */}
                                                            <div className="mb-4">
                                                                <label
                                                                    htmlFor={`vet-name-${petIndex}`}
                                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                                >
                                                                    Present Vet Name
                                                                </label>
                                                                <input
                                                                    id={`vet-name-${petIndex}`}
                                                                    type="text"
                                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                    placeholder="Enter veterinary's name"
                                                                    value={pet.presentVetName || ''}
                                                                    onChange={(e) =>
                                                                        updatePetData(
                                                                            petIndex,
                                                                            'presentVetName',
                                                                            e.target.value
                                                                        )
                                                                    }
                                                                />
                                                            </div>

                                                            {/* Vet Contact */}
                                                            <div className="mb-4">
                                                                <label
                                                                    htmlFor={`vet-contact-${petIndex}`}
                                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                                >
                                                                    Present Vet Contact
                                                                </label>
                                                                <input
                                                                    id={`vet-contact-${petIndex}`}
                                                                    type="tel"
                                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                    placeholder="Enter veterinary's contact number"
                                                                    value={
                                                                        pet.presentVetContact || ''
                                                                    }
                                                                    onChange={(e) =>
                                                                        updatePetData(
                                                                            petIndex,
                                                                            'presentVetContact',
                                                                            e.target.value
                                                                        )
                                                                    }
                                                                />
                                                            </div>

                                                            {/* Food Type */}
                                                            <div className="mb-4">
                                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                                    Food Type
                                                                </label>
                                                                <div className="flex flex-col gap-2">
                                                                    <label className="flex items-center">
                                                                        <input
                                                                            type="radio"
                                                                            value="commercial"
                                                                            checked={
                                                                                pet.foodType ===
                                                                                'commercial'
                                                                            }
                                                                            onChange={(e) =>
                                                                                updatePetData(
                                                                                    petIndex,
                                                                                    'foodType',
                                                                                    e.target.value
                                                                                )
                                                                            }
                                                                            className="mr-2"
                                                                        />
                                                                        Commercial / Packed Food
                                                                    </label>
                                                                    <label className="flex items-center">
                                                                        <input
                                                                            type="radio"
                                                                            value="cookedMeal"
                                                                            checked={
                                                                                pet.foodType ===
                                                                                'cookedMeal'
                                                                            }
                                                                            onChange={(e) =>
                                                                                updatePetData(
                                                                                    petIndex,
                                                                                    'foodType',
                                                                                    e.target.value
                                                                                )
                                                                            }
                                                                            className="mr-2"
                                                                        />
                                                                        Home Cooked Food
                                                                    </label>
                                                                    <label className="flex items-center">
                                                                        <input
                                                                            type="radio"
                                                                            value="both"
                                                                            checked={
                                                                                pet.foodType ===
                                                                                'both'
                                                                            }
                                                                            onChange={(e) =>
                                                                                updatePetData(
                                                                                    petIndex,
                                                                                    'foodType',
                                                                                    e.target.value
                                                                                )
                                                                            }
                                                                            className="mr-2"
                                                                        />
                                                                        Both
                                                                    </label>
                                                                </div>
                                                            </div>

                                                            {/* Medical Condition */}
                                                            <div className="mb-4">
                                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                                    Any Medical Condition?
                                                                </label>
                                                                <div className="flex gap-4">
                                                                    <label className="flex items-center">
                                                                        <input
                                                                            type="radio"
                                                                            value="yes"
                                                                            checked={
                                                                                pet.hasMedicalCondition ===
                                                                                'yes'
                                                                            }
                                                                            onChange={(e) =>
                                                                                updatePetData(
                                                                                    petIndex,
                                                                                    'hasMedicalCondition',
                                                                                    e.target.value
                                                                                )
                                                                            }
                                                                            className="mr-2"
                                                                        />
                                                                        Yes
                                                                    </label>
                                                                    <label className="flex items-center">
                                                                        <input
                                                                            type="radio"
                                                                            value="no"
                                                                            checked={
                                                                                pet.hasMedicalCondition ===
                                                                                'no'
                                                                            }
                                                                            onChange={(e) =>
                                                                                updatePetData(
                                                                                    petIndex,
                                                                                    'hasMedicalCondition',
                                                                                    e.target.value
                                                                                )
                                                                            }
                                                                            className="mr-2"
                                                                        />
                                                                        No
                                                                    </label>
                                                                </div>
                                                            </div>

                                                            {pet.hasMedicalCondition === 'yes' && (
                                                                <div className="mb-4">
                                                                    <label
                                                                        htmlFor={`medical-condition-${petIndex}`}
                                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                                    >
                                                                        Medical Condition Name
                                                                    </label>
                                                                    <input
                                                                        id={`medical-condition-${petIndex}`}
                                                                        type="text"
                                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                        placeholder="Enter medical condition"
                                                                        value={
                                                                            pet.medicalConditionName ||
                                                                            ''
                                                                        }
                                                                        onChange={(e) =>
                                                                            updatePetData(
                                                                                petIndex,
                                                                                'medicalConditionName',
                                                                                e.target.value
                                                                            )
                                                                        }
                                                                    />
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>

                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#58b9d0] font-Manrope font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center mt-4"
                                                >
                                                    Register
                                                </button>

                                                {error && (
                                                    <>
                                                        {error?.data?.map((err, index) => (
                                                            <div
                                                                key={index}
                                                                className="text-center mt-5 text-red-600"
                                                            >
                                                                {err?.message}
                                                            </div>
                                                        ))}
                                                    </>
                                                )}
                                            </form>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-6/12 bg-cover hidden lg:block">
                                    <img src={LoginImg} alt="LoginImg" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
};

export default UserRegistrationModal;
