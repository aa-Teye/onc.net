// Verse of the day — King James Version (public domain).
// One verse shows per day, in order, then the list repeats. Add more any time.
// `declare` is a short faith declaration for the day.
export const VERSES = [
  { ref: '1 John 5:4', text: 'For whatsoever is born of God overcometh the world: and this is the victory that overcometh the world, even our faith.', declare: 'I am born of God — I overcome the world by my faith.' },
  { ref: 'Revelation 12:11', text: 'And they overcame him by the blood of the Lamb, and by the word of their testimony; and they loved not their lives unto the death.', declare: 'By the blood of Jesus and my testimony, I overcome.' },
  { ref: 'Hebrews 13:8', text: 'Jesus Christ the same yesterday, and to day, and for ever.', declare: 'The same Jesus who worked miracles then is working in my life today.' },
  { ref: 'Romans 8:37', text: 'Nay, in all these things we are more than conquerors through him that loved us.', declare: 'I am more than a conqueror through Christ who loves me.' },
  { ref: 'Philippians 4:13', text: 'I can do all things through Christ which strengtheneth me.', declare: 'Christ strengthens me — I can do all things today.' },
  { ref: 'Isaiah 41:10', text: 'Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.', declare: 'God is with me; I will not fear.' },
  { ref: 'Joshua 1:9', text: 'Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.', declare: 'I am strong and courageous, for the Lord goes with me.' },
  { ref: 'John 16:33', text: 'These things I have spoken unto you, that in me ye might have peace. In the world ye shall have tribulation: but be of good cheer; I have overcome the world.', declare: 'Jesus has overcome the world — I walk in His peace.' },
  { ref: 'Mark 11:23', text: 'For verily I say unto you, That whosoever shall say unto this mountain, Be thou removed, and be thou cast into the sea; and shall not doubt in his heart, but shall believe that those things which he saith shall come to pass; he shall have whatsoever he saith.', declare: 'I speak to my mountains in faith, and they move.' },
  { ref: '1 Corinthians 13:13', text: 'And now abideth faith, hope, charity, these three; but the greatest of these is charity.', declare: 'Love leads my life today.' },
  { ref: 'Galatians 5:6', text: 'For in Jesus Christ neither circumcision availeth any thing, nor uncircumcision; but faith which worketh by love.', declare: 'My faith works by love.' },
  { ref: 'Psalm 23:1', text: 'The LORD is my shepherd; I shall not want.', declare: 'The Lord is my shepherd — I lack nothing.' },
  { ref: 'Proverbs 3:5-6', text: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.', declare: 'I trust the Lord, and He directs my path.' },
  { ref: 'Isaiah 40:31', text: 'But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.', declare: 'I mount up with wings as an eagle.' },
  { ref: 'Jeremiah 29:11', text: 'For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.', declare: 'God’s thoughts toward me are good — my end is expected.' },
  { ref: '3 John 1:2', text: 'Beloved, I wish above all things that thou mayest prosper and be in health, even as thy soul prospereth.', declare: 'I prosper and am in health as my soul prospers.' },
  { ref: 'Isaiah 53:5', text: 'But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.', declare: 'By His stripes I am healed.' },
  { ref: 'Deuteronomy 28:13', text: 'And the LORD shall make thee the head, and not the tail; and thou shalt be above only, and thou shalt not be beneath; if that thou hearken unto the commandments of the LORD thy God, which I command thee this day, to observe and to do them.', declare: 'I am the head and not the tail, above only and not beneath.' },
  { ref: 'Romans 8:28', text: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.', declare: 'All things are working together for my good.' },
  { ref: '2 Corinthians 5:17', text: 'Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.', declare: 'I am a new creation in Christ.' },
  { ref: 'Matthew 6:33', text: 'But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.', declare: 'I seek first the Kingdom, and all things are added to me.' },
  { ref: 'Psalm 91:1', text: 'He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty.', declare: 'I dwell in the secret place of the Most High.' },
  { ref: 'Ephesians 3:20', text: 'Now unto him that is able to do exceeding abundantly above all that we ask or think, according to the power that worketh in us.', declare: 'God is doing exceedingly, abundantly above all I ask.' },
  { ref: 'Hebrews 11:6', text: 'But without faith it is impossible to please him: for he that cometh to God must believe that he is, and that he is a rewarder of them that diligently seek him.', declare: 'I diligently seek God, and He rewards me.' },
  { ref: 'Acts 1:8', text: 'But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.', declare: 'The Holy Spirit empowers me to be a witness.' },
  { ref: 'John 15:5', text: 'I am the vine, ye are the branches: He that abideth in me, and I in him, the same bringeth forth much fruit: for without me ye can do nothing.', declare: 'I abide in Christ and bear much fruit.' },
  { ref: 'Matthew 22:39', text: 'And the second is like unto it, Thou shalt love thy neighbour as thyself.', declare: 'I love my neighbour as myself.' },
  { ref: '2 Timothy 1:7', text: 'For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.', declare: 'I have power, love and a sound mind.' },
  { ref: 'Psalm 118:24', text: 'This is the day which the LORD hath made; we will rejoice and be glad in it.', declare: 'I rejoice in this day the Lord has made.' },
  { ref: 'Lamentations 3:22-23', text: 'It is of the LORD’S mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.', declare: 'His mercies are new for me this morning.' },
  { ref: 'Philippians 4:19', text: 'But my God shall supply all your need according to his riches in glory by Christ Jesus.', declare: 'My God supplies all my needs.' },
]

const DAY = 86400000
const EPOCH = Date.UTC(2026, 0, 1)

export function verseFor(date = new Date()) {
  const n = Math.floor((date.getTime() - EPOCH) / DAY)
  return VERSES[((n % VERSES.length) + VERSES.length) % VERSES.length]
}
