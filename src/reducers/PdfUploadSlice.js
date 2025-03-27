import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import errorHandler from "../stores/errorHandler";
import api from "../stores/api";
import axios from "axios";

//const aiUrl = import.meta.env.VITE_AI_URL
export const pdfUploads = createAsyncThunk(
    'pdfUploads',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await api.post('https://aimlvideogeneroter.storylimo.com/process_pdf', userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }
    }
)

export const pdfUploadsForPaid = createAsyncThunk(
    'pdfUploadsForPaid',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await api.post('https://aimlvideogeneroter.storylimo.com/appelavenlab/process_pdf', userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }
    }
)

export const pdfUploadsForPro = createAsyncThunk(
    'pdfUploadsForPro',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await api.post('https://aimlvideogeneroter.storylimo.com/video_pdf/convert', userInput);
            if (response?.data?.status === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }
    }
)

export const mp3ToText = createAsyncThunk(
    'mp3ToText',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await axios.post('https://aimlvideogeneroter.storylimo.com/process_mp3_to_text', userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }
    }
)
export const textToStory = createAsyncThunk(
    'textToStory',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await axios.post('https://aimlvideogeneroter.storylimo.com/process_text_to_story', userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }
    }
)

export const processMp3 = createAsyncThunk(
    'processMp3',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await axios.post('https://aimlvideogeneroter.storylimo.com/process_mp3', userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }
    }
)



export const processMp3ForPro = createAsyncThunk(
    'processMp3ForPro',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await axios.post('https://aimlvideogeneroter.storylimo.com/appelavenlab/elabenlabprocess_mp3', userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }
    }
)

export const createdVideo = createAsyncThunk(
    'createdVideo',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await api.post(`user/video/create`, userInput);
            if (response?.data?.status_code === 201) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }

    }
)
export const generateVideo = createAsyncThunk(
    'generateVideo',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await axios.post(`https://storylimopythonapi.storylimo.com/agent/full-video`, userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }

    }
)

export const generateFlipVideo = createAsyncThunk(
    'generateFlipVideo',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await axios.post(`https://storylimopythonapi.storylimo.com/agent/flipbook-video`, userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }

    }
)


export const generateFlipVideoDynamic = createAsyncThunk(
    'generateFlipVideoDynamic',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await axios.post(`https://storylimopythonapi.storylimo.com/agent/flipbook-dynamic-video`, userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }

    }
)
export const lisingOfVideo = createAsyncThunk(
    'lisingOfVideo',
    async ({ entity, limit, page }, { rejectWithValue }) => {
        try {
            const response = await api.get(`user/video/list/${entity}/${limit}/${page}`, { entity, limit, page });
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }

    }
)

export const lisingOfAudio = createAsyncThunk(
    'lisingOfAudio',
    async ({ entity, limit, page }, { rejectWithValue }) => {
        try {
            const response = await api.get(`user/video/list/${entity}/${limit}/${page}`, { entity, limit, page });
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }

    }
)

export const pdfUploadForVoice = createAsyncThunk(
    'pdfUploadForVoice',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await api.post('https://aimlvideogeneroter.storylimo.com/process-pdf-audio', userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }
    }
)

export const featuresVideo = createAsyncThunk(
    'featuresVideo',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await api.post(`user/feature-video`, userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }

    }
)

const initialState = {
    uploadPdfData: "",
    loading: false,
    error: false,
    generatedVideo: "",
    generationVideoLoader: false,
    mp3ToTextData: "",
    textToStoryData: "",
    processMp3Data: "",
    processMp3Loader: false,
    createdVideoData: "",
    videoListData: [],
    audioListData: [],
    pdfAudioData: "",
    featuresVideoList: [],
    generatedFlipVideo: "",
    pdfUploadFoPaidData: "",
    dynamicFlipVideo: "",
    pdfUploadForProData: "",
    processMp3ForProData: ""
}
const PdfUploadSlice = createSlice(
    {
        name: "pdfUpload",
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder.addCase(pdfUploads.pending, (state) => {
                state.generationVideoLoader = true
            })
                .addCase(pdfUploads.fulfilled, (state, { payload }) => {
                    state.generationVideoLoader = false
                    state.uploadPdfData = payload
                    state.error = false
                })
                .addCase(pdfUploads.rejected, (state, { payload }) => {
                    state.generationVideoLoader = false
                    state.error = payload
                })
                .addCase(generateVideo.pending, (state) => {
                    state.generationVideoLoader = true
                })
                .addCase(generateVideo.fulfilled, (state, { payload }) => {
                    state.generationVideoLoader = false
                    state.generatedVideo = payload
                    state.error = false
                })
                .addCase(generateVideo.rejected, (state, { payload }) => {
                    state.generationVideoLoader = false
                    state.error = payload
                })
                .addCase(mp3ToText.pending, (state) => {
                    state.loading = true
                })
                .addCase(mp3ToText.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.mp3ToTextData = payload
                    state.error = false
                })
                .addCase(mp3ToText.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
                .addCase(textToStory.pending, (state) => {
                    state.loading = true
                })
                .addCase(textToStory.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.textToStoryData = payload
                    state.error = false
                })
                .addCase(textToStory.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
                .addCase(processMp3.pending, (state) => {
                    state.processMp3Loader = true
                })
                .addCase(processMp3.fulfilled, (state, { payload }) => {
                    state.processMp3Loader = false
                    state.processMp3Data = payload
                    state.error = false
                })
                .addCase(processMp3.rejected, (state, { payload }) => {
                    state.processMp3Loader = false
                    state.error = payload
                })
                .addCase(createdVideo?.pending, (state) => {
                    state.loading = true
                })
                .addCase(createdVideo.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.createdVideoData = payload
                    state.error = false
                })
                .addCase(createdVideo.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
                .addCase(lisingOfVideo.pending, (state) => {
                    state.loading = true
                })
                .addCase(lisingOfVideo.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.videoListData = payload
                    state.error = false
                })
                .addCase(lisingOfVideo.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
                .addCase(lisingOfAudio.pending, (state) => {
                    state.loading = true
                })
                .addCase(lisingOfAudio.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.audioListData = payload
                    state.error = false
                })
                .addCase(lisingOfAudio.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
                .addCase(pdfUploadForVoice.pending, (state) => {
                    state.loading = true
                })
                .addCase(pdfUploadForVoice.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.pdfAudioData = payload
                    state.error = false
                })
                .addCase(pdfUploadForVoice.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
                .addCase(featuresVideo.pending, (state) => {
                    state.loading = true
                })
                .addCase(featuresVideo.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.featuresVideoList = payload
                    state.error = false
                })
                .addCase(featuresVideo.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
                .addCase(generateFlipVideo.pending, (state) => {
                    state.generationVideoLoader = true
                })
                .addCase(generateFlipVideo.fulfilled, (state, { payload }) => {
                    state.generationVideoLoader = false
                    state.generatedVideo = payload
                    state.error = false
                })
                .addCase(generateFlipVideo.rejected, (state, { payload }) => {
                    state.generationVideoLoader = true
                    state.error = payload
                })
                .addCase(pdfUploadsForPaid.pending, (state) => {
                    state.generationVideoLoader = true
                })
                .addCase(pdfUploadsForPaid.fulfilled, (state, { payload }) => {
                    state.generationVideoLoader = false
                    state.pdfUploadFoPaidData = payload
                    state.error = false
                })
                .addCase(pdfUploadsForPaid.rejected, (state, { payload }) => {
                    state.generationVideoLoader = false
                    state.error = payload
                })
                .addCase(generateFlipVideoDynamic.pending, (state) => {
                    state.generationVideoLoader = true
                })
                .addCase(generateFlipVideoDynamic.fulfilled, (state, { payload }) => {
                    state.generationVideoLoader = false
                    state.generatedVideo = payload
                    state.error = false
                })
                .addCase(generateFlipVideoDynamic.rejected, (state, { payload }) => {
                    state.generationVideoLoader = false
                    state.error = payload
                })
                .addCase(pdfUploadsForPro.pending, (state) => {
                    state.generationVideoLoader = true
                })
                .addCase(pdfUploadsForPro.fulfilled, (state, { payload }) => {
                    state.generationVideoLoader = false
                    state.pdfUploadForProData = payload
                    state.error = false
                })
                .addCase(pdfUploadsForPro.rejected, (state, { payload }) => {
                    state.generationVideoLoader = false
                    state.error = payload
                })
                .addCase(processMp3ForPro.pending, (state) => {
                    state.processMp3Loader = true
                })
                .addCase(processMp3ForPro.fulfilled, (state, { payload }) => {
                    state.processMp3Loader = false
                    state.processMp3ForProData = payload
                    state.error = false
                })
                .addCase(processMp3ForPro.rejected, (state, { payload }) => {
                    state.processMp3Loader = false
                    state.error = payload
                })
        }
    }
)
export default PdfUploadSlice.reducer;